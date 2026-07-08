import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { getPlayer } from "@/lib/session";
import { requireCase } from "@/content/cases";
import { db, caseRuns } from "@/lib/db";
import { getRun } from "@/lib/game/state";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GENERIC: [string, string, string] = [
  "Reconsider who actually benefits from this death.",
  "One suspect is protecting a specific fact. Find the topic they steer away from.",
  "Press the guilty party on the detail their alibi depends on, backed by evidence.",
];

// Deal the next Lead tier (nudge -> pointer -> exact question). Costs score,
// never money; deepest tier used is subtracted at scoring time (DOCS §7).
export async function POST(req: NextRequest) {
  const player = await getPlayer();
  const { runId } = (await req.json().catch(() => ({}))) as { runId?: string };
  if (!runId) return json({ error: "bad_request" }, 400);

  const run = await getRun(runId);
  if (!run || run.userId !== player.id) return json({ error: "not_found" }, 404);
  if (run.status !== "open") return json({ error: "run_closed" }, 409);

  const c = requireCase(run.caseSlug);
  const leads = c.leads ?? GENERIC;

  const nextTier = Math.min(run.leadTier + 1, 3);
  if (nextTier === run.leadTier) {
    return json({ tier: run.leadTier, text: leads[run.leadTier - 1], exhausted: true });
  }

  await db.update(caseRuns).set({ leadTier: nextTier }).where(eq(caseRuns.id, runId));
  return json({ tier: nextTier, text: leads[nextTier - 1], exhausted: nextTier >= 3 });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
