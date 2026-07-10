import { NextRequest } from "next/server";
import { eq, sql } from "drizzle-orm";
import { getPlayer } from "@/lib/session";
import { requireCase } from "@/content/cases";
import { db, caseRuns, users, leaderboardEntries } from "@/lib/db";
import { getRun } from "@/lib/game/state";
import { getRunFlags } from "@/lib/game/run";
import { whoOptions } from "@/lib/game/public";
import { scoreCase, isCorrectWho } from "@/lib/game/scoring";
import { gradeReport } from "@/lib/ai/report";
import { rankForXp } from "@/lib/game/ranks";
import { onCaseClose, award } from "@/lib/game/achievements";
import { rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The report -> verdict + scoring. The player picks WHO from the people they
// have actually opened, and types HOW and WHY in their own words; an AI
// grader passes or fails each part against the authored solution.
// Wrong WHO fails the case. Right WHO closes it; both parts passing stamps
// AIRTIGHT.
export async function POST(req: NextRequest) {
  const player = await getPlayer();
  const body = (await req.json().catch(() => ({}))) as {
    runId?: string;
    who?: string;
    how?: string;
    why?: string;
  };
  const { runId, who } = body;
  const how = (body.how ?? "").trim();
  const why = (body.why ?? "").trim();
  if (!runId || !who) return json({ error: "bad_request" }, 400);

  // Burst protection on the grader (LLM) route, per user and per IP.
  const limited = await rateLimit(req, {
    route: "accuse",
    userId: player.id,
    perUser: 10,
    perIp: 15,
    windowSec: 60,
  });
  if (!limited.ok) return json({ error: "rate_limited" }, 429);

  const run = await getRun(runId);
  if (!run || run.userId !== player.id) return json({ error: "not_found" }, 404);
  if (run.status !== "open") return json({ error: "already_closed" }, 409);

  const c = requireCase(run.caseSlug);
  const flags = await getRunFlags(runId);

  // WHO must be someone the player has actually opened or uncovered.
  const options = whoOptions(c, flags);
  if (!options.some((o) => o.key === who)) return json({ error: "unknown_who" }, 400);

  // Authored fork (Case 15): taking the deal is an alternate ending, not a fail.
  if (c.forkEnding && who === c.forkEnding.culprit) {
    await db
      .update(caseRuns)
      .set({ status: "closed", score: 0, endedAt: new Date() })
      .where(eq(caseRuns.id, runId));
    await award(player.id, c.forkEnding.achievement).catch(() => {});
    return json({
      result: "fork",
      stamp: c.forkEnding.stamp,
      beats: c.forkEnding.beats,
      correct: true,
      fork: true,
    });
  }

  if (!isCorrectWho(c, who)) {
    await db
      .update(caseRuns)
      .set({ status: "failed", endedAt: new Date() })
      .where(eq(caseRuns.id, runId));
    // Suspects and decoy extraWho entries can carry their own failure copy
    // (e.g. naming the un-chargeable torch instead of the man who paid him).
    const authoredFail =
      c.suspects[who]?.failBeats ??
      c.solution.extraWho?.find((w) => w.key === who)?.failBeats;
    return json({
      result: "failed",
      stamp: "FAILED",
      beats: authoredFail ?? c.verdictBeats.failed,
      correct: false,
    });
  }

  // Right WHO. Grade the typed report against the authored solution. The
  // accused's label goes along so pronouns in the typed text resolve.
  const accusedLabel = options.find((o) => o.key === who)?.label ?? who;
  const grade =
    how.length >= 8 || why.length >= 8
      ? await gradeReport({
          accused: accusedLabel,
          solutionHow: c.solution.how,
          solutionWhy: c.solution.why,
          playerHow: how,
          playerWhy: why,
        })
      : { how_pass: false, why_pass: false, note: "" };

  const airtight = grade.how_pass && grade.why_pass;
  const score = scoreCase({
    tapeUsed: run.tapeUsed,
    deepestLeadTier: run.leadTier,
    howPass: grade.how_pass,
    whyPass: grade.why_pass,
  });

  await db.transaction(async (tx) => {
    await tx
      .update(caseRuns)
      .set({ status: "closed", score, airtight, endedAt: new Date() })
      .where(eq(caseRuns.id, runId));

    // XP + rank (best-effort per-case award).
    const [u] = await tx
      .update(users)
      .set({ xp: sql`${users.xp} + ${score}` })
      .where(eq(users.id, player.id))
      .returning();
    if (u) {
      const newRank = rankForXp(u.xp);
      if (newRank !== u.badgeRank) {
        await tx.update(users).set({ badgeRank: newRank }).where(eq(users.id, player.id));
      }
    }

    // Leaderboard: keep the player's best score for this case.
    await tx
      .insert(leaderboardEntries)
      .values({ caseSlug: run.caseSlug, userId: player.id, score, tapeUsed: run.tapeUsed })
      .onConflictDoUpdate({
        target: [leaderboardEntries.caseSlug, leaderboardEntries.userId],
        set: { score, tapeUsed: run.tapeUsed },
      });
  });

  const unlocked = await onCaseClose({
    userId: player.id,
    caseSlug: run.caseSlug,
    correct: true,
    airtight,
    tapeUsed: run.tapeUsed,
    tapeBudget: run.tapeBudget,
    leadTier: run.leadTier,
    runId,
    hour: new Date().getHours(),
  });
  // Every authored finding surfaced before closing?
  const allFindings = Object.values(c.findings).every(
    (f) => !f.revealedBy || flags.has(f.revealedBy),
  );
  if (allFindings) {
    const d = await award(player.id, "full_file").catch(() => null);
    if (d) unlocked.push(d.name);
  }

  return json({
    result: "closed",
    stamp: airtight ? "AIRTIGHT" : "CLOSED",
    beats: airtight ? c.verdictBeats.airtight : c.verdictBeats.closed,
    correct: true,
    airtight,
    howPass: grade.how_pass,
    whyPass: grade.why_pass,
    graderNote: grade.note,
    score,
    achievements: unlocked,
  });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
