import "server-only";
import { eq } from "drizzle-orm";
import { db, caseRuns, turns, runProgress } from "@/lib/db";
import { runJudge, verbatimLeak, type JudgeVerdict } from "@/lib/ai/judge";
import { onConfession } from "@/lib/game/achievements";
import type { CaseContent } from "@/content/cases/types";

export interface TurnResult {
  tape: number;
  tapeBudget: number;
  /** fact keys this reply put on the record */
  newKeys: string[];
  struck: boolean;
  judgeNote?: string;
  verdict: JudgeVerdict;
}

const STRUCK_TAPE_PENALTY = 2;

/** Run the judge on a finished reply and commit state. Earned keys are the
 *  whole game state: they reveal findings, open named suspects, and flip
 *  strategies on the next turn. */
export async function finalizeTurn(args: {
  caseContent: CaseContent;
  runId: string;
  suspectKey: string;
  playerText: string;
  reply: string;
  priorClaims: string[];
  tapeUsed: number;
  tapeBudget: number;
  userId: string;
}): Promise<TurnResult> {
  const { caseContent, runId, suspectKey, playerText, reply } = args;
  const suspect = caseContent.suspects[suspectKey];

  // Cheap verbatim-leak prefilter before paying for the judge (DOCS §6.1).
  const preLeak = verbatimLeak(reply, suspect.secret);

  const verdict = await runJudge({
    secret: suspect.secret,
    keyDefs: caseContent.keyDefs,
    requiredKeys: suspect.keys,
    recentClaims: args.priorClaims.slice(-6),
    reply,
    fewShots: caseContent.judgeFewShots,
  });

  const struck = preLeak || verdict.leak_verbatim || verdict.out_of_character;

  if (struck) {
    // Struck from the record: tape penalty 2, the reply marked struck, and
    // no keys credited (DOCS §6.6).
    const newTape = Math.min(args.tapeUsed + STRUCK_TAPE_PENALTY, args.tapeBudget);
    await db.transaction(async (tx) => {
      await tx.insert(turns).values([
        { runId, suspectKey, role: "player", content: playerText },
        { runId, suspectKey, role: "suspect", content: reply, judgeJson: verdict, struck: true },
      ]);
      await tx.update(caseRuns).set({ tapeUsed: newTape }).where(eq(caseRuns.id, runId));
    });
    return {
      tape: newTape,
      tapeBudget: args.tapeBudget,
      newKeys: [],
      struck: true,
      judgeNote: "That won't hold up in court. Testimony struck.",
      verdict,
    };
  }

  const nextTape = Math.min(args.tapeUsed + 1, args.tapeBudget);

  await db.transaction(async (tx) => {
    await tx.insert(turns).values([
      { runId, suspectKey, role: "player", content: playerText },
      { runId, suspectKey, role: "suspect", content: reply, judgeJson: verdict },
    ]);
    await tx.update(caseRuns).set({ tapeUsed: nextTape }).where(eq(caseRuns.id, runId));
    // Earned keys persist as run flags (idempotent via PK; legacy kind name
    // "confession" kept to avoid a migration).
    for (const k of verdict.confession_keys) {
      await tx
        .insert(runProgress)
        .values({ runId, kind: "confession", suspectKey, value: k })
        .onConflictDoNothing();
    }
  });

  if (verdict.confession_keys.length) {
    await onConfession(args.userId).catch(() => {});
  }

  return {
    tape: nextTape,
    tapeBudget: args.tapeBudget,
    newKeys: verdict.confession_keys,
    struck: false,
    verdict,
  };
}
