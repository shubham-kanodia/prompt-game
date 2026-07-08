import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db, promoRedemptions } from "@/lib/db";
import { PROMOS, normalizePromo, type Promo } from "@/content/promos";
import { hasEntitlement } from "@/lib/entitlement";

export type PromoReason =
  | "promo_invalid" // no such code
  | "promo_exhausted" // all uses spent
  | "promo_already_used" // this user already redeemed it
  | "already_owned"; // user already owns the game

export type PromoCheck =
  | { ok: true; code: string; promo: Promo }
  | { ok: false; reason: PromoReason };

/** Resolve a (case-insensitive) code to its config, or null if unknown. */
export function lookupPromo(input: string): { code: string; promo: Promo } | null {
  const code = normalizePromo(input);
  const promo = PROMOS[code];
  return promo ? { code, promo } : null;
}

/** How many times this exact (already-normalised) code has been redeemed. */
export async function promoUses(code: string): Promise<number> {
  const [row] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(promoRedemptions)
    .where(eq(promoRedemptions.code, code));
  return row?.n ?? 0;
}

/** Whether this user has already redeemed this exact code. */
async function userRedeemed(code: string, userId: string): Promise<boolean> {
  const row = await db.query.promoRedemptions.findFirst({
    where: and(eq(promoRedemptions.code, code), eq(promoRedemptions.userId, userId)),
  });
  return Boolean(row);
}

/**
 * Validate that a code can be redeemed by this user right now: it exists, has
 * uses left, the user hasn't already used it, and the user doesn't already own
 * the game. Checked both when starting checkout and again before granting.
 */
export async function assertRedeemable(input: string, userId: string): Promise<PromoCheck> {
  const found = lookupPromo(input);
  if (!found) return { ok: false, reason: "promo_invalid" };
  const { code, promo } = found;

  if (await hasEntitlement(userId)) return { ok: false, reason: "already_owned" };
  if (await userRedeemed(code, userId)) return { ok: false, reason: "promo_already_used" };
  if ((await promoUses(code)) >= promo.maxUses) return { ok: false, reason: "promo_exhausted" };

  return { ok: true, code, promo };
}

/**
 * Record a redemption. Idempotent on the unique (code, user_id) index, so a
 * double-submit can't burn two uses. Returns false if the row already existed.
 */
export async function recordRedemption(
  code: string,
  userId: string,
  paymentId?: string,
): Promise<boolean> {
  const rows = await db
    .insert(promoRedemptions)
    .values({ code: normalizePromo(code), userId, paymentId: paymentId ?? null })
    .onConflictDoNothing()
    .returning({ id: promoRedemptions.id });
  return rows.length > 0;
}
