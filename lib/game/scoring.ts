import type { CaseContent } from "@/content/cases/types";

export interface ScoreInput {
  tapeUsed: number;
  deepestLeadTier: number; // 0-3
  howPass: boolean;
  whyPass: boolean;
}

/** Closing score: base 1000, minus tape and hints, plus the typed report's
 *  passed parts. AIRTIGHT (both parts pass) adds the finisher's bonus. */
export function scoreCase(i: ScoreInput): number {
  let score = 1000;
  score -= 12 * i.tapeUsed;
  score -= 150 * i.deepestLeadTier;
  if (i.howPass) score += 150;
  if (i.whyPass) score += 150;
  if (i.howPass && i.whyPass) score += 200;
  return Math.max(0, Math.round(score));
}

/** Every WHO answer the case accepts as correct (the solution, plus the fork
 *  which is handled separately by the accuse route). */
export function isCorrectWho(caseContent: CaseContent, who: string): boolean {
  return who === caseContent.solution.who;
}
