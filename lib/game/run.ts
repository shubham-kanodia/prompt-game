import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db, caseRuns, runProgress } from "@/lib/db";
import type { CaseContent } from "@/content/cases/types";

/** Get the player's current open run for a case, or start a fresh attempt. On a
 *  failed prior attempt, a new attempt row is created (DOCS §7). Paid players
 *  get double the tape (questions) budget. `created` is true only when a new
 *  attempt row was inserted, so callers can charge the daily attempt quota once. */
export async function getOrCreateRun(
  userId: string,
  caseContent: CaseContent,
  opts: { solo?: boolean; paid?: boolean } = {},
): Promise<{ run: typeof caseRuns.$inferSelect; created: boolean }> {
  const existing = await db.query.caseRuns.findFirst({
    where: and(eq(caseRuns.userId, userId), eq(caseRuns.caseSlug, caseContent.slug)),
    orderBy: [desc(caseRuns.attempt)],
  });
  if (existing && existing.status === "open") return { run: existing, created: false };

  const attempt = existing ? existing.attempt + 1 : 1;
  const base =
    opts.solo && caseContent.coop ? caseContent.coop.soloTape : caseContent.tape;
  const tapeBudget = base * (opts.paid ? 2 : 1);

  const [run] = await db
    .insert(caseRuns)
    .values({
      userId,
      caseSlug: caseContent.slug,
      attempt,
      status: "open",
      tapeBudget,
    })
    .returning();
  return { run, created: true };
}

/** Every fact key earned this run. Keys are the only game state: they reveal
 *  findings, open named suspects, and flip strategies. (Stored under the
 *  legacy runProgress kind "confession" to avoid a migration.) */
export async function getRunFlags(runId: string): Promise<Set<string>> {
  const rows = await db.query.runProgress.findMany({
    where: and(eq(runProgress.runId, runId), eq(runProgress.kind, "confession")),
  });
  return new Set(rows.map((r) => r.value));
}
