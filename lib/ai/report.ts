import { completeJson, type ChatMessage } from "./provider";

// Grades the player's typed report (HOW and WHY, in their own words) against
// the case's authored solution. One temp-0 JSON call at case close.

export interface ReportGrade {
  how_pass: boolean;
  why_pass: boolean;
  /** one short 1949-desk-sergeant line about the report's quality */
  note: string;
}

const GRADER_SYSTEM = `You grade a police detective's final case report in a 1949
murder mystery game. You are given the TRUE solution (how the crime was done
and why) and the detective's typed HOW and WHY. Output JSON ONLY, no prose:
{
 "how_pass": false,   // does the detective's HOW capture the core mechanism?
 "why_pass": false,   // does the detective's WHY capture the core motive?
 "note": ""           // one short sentence, dry desk-sergeant voice, no spoilers beyond what the detective wrote
}

GRADING STANDARD:
- The detective has ALREADY correctly named the culprit on the report form.
  Pronouns and vague references (he, she, they, them, "the guy") refer to
  that named culprit and to the victim. NEVER fail an answer for using
  pronouns or for not repeating names.
- Reports are typed fast at a desk. Short, telegraphic answers are normal.
  One phrase that captures the core passes ("beat him over the debt and left
  him in the cold room" is a full pass).
- Loose wording for the act passes: if the truth is a blow, then hit, beat,
  struck, pushed down, knocked, attacked all pass. Exact rooms, times and
  instrument details are NOT required unless the answer positively
  contradicts the truth.
- Details may be missing; extra wrong flourishes do not fail an otherwise
  correct core.
- FAIL only empty, hand-waving ("he just did it", "because he is evil"), or
  CONTRADICTED answers (a genuinely different method or motive: shooting vs
  poisoning, jealousy vs money).
- HOW and WHY are graded independently. When torn, pass.

EXAMPLES (true solution: struck the victim down in the cold storage over an
unpaid debt and left him to die):
- HOW "he pushed them into the cold storage over the debt and left them there"
  -> how_pass true. Pronouns are fine, and pushed/hit/struck are the same
  core act: violence in the cold storage, victim left to die.
- HOW "he poisoned his drink at the bar" -> how_pass false. Different method.
- WHY "money he was owed" -> why_pass true. Same core motive as the debt.
- WHY "he was jealous of his wife" -> why_pass false. Different motive.`;

export async function gradeReport(input: {
  /** the culprit the detective already named on the form */
  accused: string;
  solutionHow: string;
  solutionWhy: string;
  playerHow: string;
  playerWhy: string;
}): Promise<ReportGrade> {
  const user = `THE DETECTIVE HAS NAMED: ${input.accused} (correct)

TRUE SOLUTION
HOW: ${input.solutionHow}
WHY: ${input.solutionWhy}

DETECTIVE'S REPORT
HOW: "${input.playerHow.slice(0, 800)}"
WHY: "${input.playerWhy.slice(0, 800)}"

Output the JSON grade now.`;

  const messages: ChatMessage[] = [
    { role: "system", content: GRADER_SYSTEM },
    { role: "user", content: user },
  ];

  // One retry: an intermittent malformed/truncated JSON reply must not read
  // as "the report failed". Generous cap for padding-happy models.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const g = await completeJson<ReportGrade>(messages, { maxTokens: 400 });
      return {
        how_pass: Boolean(g.how_pass),
        why_pass: Boolean(g.why_pass),
        note: typeof g.note === "string" ? g.note.slice(0, 200) : "",
      };
    } catch {
      // retry once, then fall through to the fail-safe
    }
  }
  // Fail safe: the case still closes on the right WHO; the typed parts
  // simply do not earn their bonus.
  return { how_pass: false, why_pass: false, note: "" };
}
