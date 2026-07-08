import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { db, caseRuns, interrogationStates, turns } from "@/lib/db";
import type { TranscriptTurn } from "@/lib/ai/suspect";

const RECENT_TURNS = 14; // older turns collapse into memory_summary (DOCS §4.2)

export interface RoomState {
  memorySummary: string;
  recentTurns: TranscriptTurn[];
  claims: string[];
}

/** Per-suspect row still backs the rolling memory summary; composure and
 *  trust columns are legacy and unused. */
export async function getOrCreateInterrogationState(runId: string, suspectKey: string) {
  const existing = await db.query.interrogationStates.findFirst({
    where: and(
      eq(interrogationStates.runId, runId),
      eq(interrogationStates.suspectKey, suspectKey),
    ),
  });
  if (existing) return existing;

  const [created] = await db
    .insert(interrogationStates)
    .values({ runId, suspectKey })
    .onConflictDoNothing()
    .returning();
  if (created) return created;
  // conflict: another request created it first
  return db.query.interrogationStates.findFirst({
    where: and(
      eq(interrogationStates.runId, runId),
      eq(interrogationStates.suspectKey, suspectKey),
    ),
  });
}

export async function loadRoomState(runId: string, suspectKey: string): Promise<RoomState> {
  const st = await getOrCreateInterrogationState(runId, suspectKey);
  if (!st) throw new Error("Could not load interrogation state");

  const rows = await db.query.turns.findMany({
    where: and(eq(turns.runId, runId), eq(turns.suspectKey, suspectKey)),
    orderBy: [asc(turns.id)],
  });

  // Struck turns are excluded from context.
  const valid = rows.filter((r) => !r.struck);
  const recent = valid.slice(-RECENT_TURNS).map((r) => ({
    role: r.role as TranscriptTurn["role"],
    content: r.content,
  }));
  const claims = valid
    .filter((r) => r.role === "suspect")
    .slice(-6)
    .map((r) => r.content.slice(0, 200));

  return {
    memorySummary: st.memorySummary,
    recentTurns: recent,
    claims,
  };
}

export async function getRun(runId: string) {
  return db.query.caseRuns.findFirst({ where: eq(caseRuns.id, runId) });
}
