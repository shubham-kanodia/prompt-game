import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { db, users, userAchievements, achievements } from "@/lib/db";
import { ACHIEVEMENTS } from "@/content/achievements";
import { rankForXp } from "./ranks";

const BY_KEY = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.key, a]));

/** Award an achievement once; add its XP and bump rank. Returns the def if
 *  newly earned, else null. */
export async function award(userId: string, key: string) {
  const def = BY_KEY[key];
  if (!def) return null;

  const existing = await db.query.userAchievements.findFirst({
    where: and(eq(userAchievements.userId, userId), eq(userAchievements.key, key)),
  });
  if (existing) return null;

  // ensure the catalog row exists (seeded, but be safe)
  await db
    .insert(achievements)
    .values({ key: def.key, name: def.name, descr: def.descr, xp: def.xp })
    .onConflictDoNothing();

  const inserted = await db
    .insert(userAchievements)
    .values({ userId, key })
    .onConflictDoNothing()
    .returning();
  if (!inserted.length) return null;

  if (def.xp > 0) {
    const [u] = await db
      .update(users)
      .set({ xp: sql`${users.xp} + ${def.xp}` })
      .where(eq(users.id, userId))
      .returning();
    if (u) {
      const r = rankForXp(u.xp);
      if (r !== u.badgeRank)
        await db.update(users).set({ badgeRank: r }).where(eq(users.id, userId));
    }
  }
  return def;
}

/** Called when a confession key is first earned in a run. */
export async function onConfession(userId: string) {
  return award(userId, "first_crack");
}

export interface CloseContext {
  userId: string;
  caseSlug: string;
  correct: boolean;
  airtight: boolean;
  tapeUsed: number;
  tapeBudget: number;
  leadTier: number;
  runId: string;
  hour: number; // local-ish hour for late-night achievement
}

/** Evaluate close-time achievements. Returns keys newly earned. */
export async function onCaseClose(ctx: CloseContext): Promise<string[]> {
  if (!ctx.correct) return [];
  const earned: string[] = [];
  const give = async (k: string) => {
    const d = await award(ctx.userId, k);
    if (d) earned.push(d.name);
  };

  if (ctx.airtight) await give("airtight");
  if (ctx.tapeUsed <= Math.floor(ctx.tapeBudget / 2)) await give("short_reel");
  if (ctx.leadTier === 0) await give("no_leads");
  if (ctx.hour >= 2 && ctx.hour < 5) await give("insomniac");

  // case-specific
  const specific: Record<string, string> = {
    s1c1: "the_dane",
    s1c2: "clockwork",
    s1c3: "rapport",
  };
  if (specific[ctx.caseSlug]) await give(specific[ctx.caseSlug]);

  // season completion
  if (ctx.caseSlug === "s1c5") await give("season_one");
  if (ctx.caseSlug === "s2c10") await give("season_two");
  if (ctx.caseSlug === "s3c15") await give("true_ending");

  return earned;
}

export async function listUserAchievements(userId: string) {
  return db.query.userAchievements.findMany({
    where: eq(userAchievements.userId, userId),
  });
}
