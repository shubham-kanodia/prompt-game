import "server-only";
import { eq, sql } from "drizzle-orm";
import {
  db,
  users,
  caseRuns,
  entitlements,
  userAchievements,
  leaderboardEntries,
} from "@/lib/db";

/** Move an anonymous user's progress onto an authenticated user, then retire
 *  the anon row. Called once on first Google sign-in (DOCS §10.1). */
export async function mergeUsers(anonId: string, targetId: string) {
  if (anonId === targetId) return;

  // Reassign runs to the target user.
  await db.update(caseRuns).set({ userId: targetId }).where(eq(caseRuns.userId, anonId));

  // Carry over XP.
  const anon = await db.query.users.findFirst({ where: eq(users.id, anonId) });
  if (anon && anon.xp > 0) {
    await db
      .update(users)
      .set({ xp: sql`${users.xp} + ${anon.xp}` })
      .where(eq(users.id, targetId));
  }

  // Move entitlements if the anon somehow held one (stub checkout, testing).
  await db
    .update(entitlements)
    .set({ userId: targetId })
    .where(eq(entitlements.userId, anonId))
    .catch(() => {});

  // Achievements + leaderboard entries: best-effort, ignore conflicts.
  await db
    .update(userAchievements)
    .set({ userId: targetId })
    .where(eq(userAchievements.userId, anonId))
    .catch(() => {});
  await db
    .update(leaderboardEntries)
    .set({ userId: targetId })
    .where(eq(leaderboardEntries.userId, anonId))
    .catch(() => {});

  // Retire the anon row (unlink cookie so it can't be reused).
  await db
    .update(users)
    .set({ cookieId: null, isAnonymous: false })
    .where(eq(users.id, anonId));
}
