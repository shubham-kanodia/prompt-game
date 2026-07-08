import "server-only";
import { eq } from "drizzle-orm";
import { db, entitlements } from "@/lib/db";
import { CASE_META_BY_SLUG } from "@/content/cases/manifest";

/** Does the user own the full game? */
export async function hasEntitlement(userId: string): Promise<boolean> {
  const e = await db.query.entitlements.findFirst({
    where: eq(entitlements.userId, userId),
  });
  return Boolean(e);
}

/** Can this user open this case right now? Free cases (levels 0-3) are open to
 *  everyone; level 4 onward needs the $9.99 entitlement. */
export async function canPlayCase(
  userId: string,
  slug: string,
): Promise<{ allowed: boolean; reason?: "paywall" | "unknown" }> {
  const meta = CASE_META_BY_SLUG[slug];
  if (!meta) return { allowed: false, reason: "unknown" };
  if (meta.isFree) return { allowed: true };
  const owned = await hasEntitlement(userId);
  return owned ? { allowed: true } : { allowed: false, reason: "paywall" };
}

/** Grant entitlement (stub checkout now, Stripe webhook later). */
export async function grantEntitlement(userId: string, stripeId?: string) {
  await db
    .insert(entitlements)
    .values({ userId, product: "full_game", stripeId })
    .onConflictDoNothing();
}
