// The TS contract every case compiles from. SERVER ONLY —
// secrets, strategies and the solution must never reach the client.
//
// The game in one line: interrogate suspects, watch the FINDINGS pile up,
// suspects open the moment testimony names them, then write your report
// (WHO did it, plus HOW and WHY in your own words, graded by the AI).

export type Tier = 0.5 | 1 | 2 | 2.5 | 3 | 3.5 | 4;

export type FlagKey = string;
export type SuspectKey = string;

export interface Photo {
  key: string;
  caption: string;
  /** optional emoji/glyph stand-in for artwork in the paper-noir UI */
  glyph?: string;
}

export interface SuspectContent {
  name: string;
  identity: string; // one-line identity for the prompt header
  persona: string; // 5-8 lines, carries the acting quality
  knowledge: string[]; // bulleted facts incl. a timeline
  secret: string; // one concrete paragraph
  strategies: {
    default: string;
    /** strategy paragraph swaps keyed by the fallback name */
    fallbacks: Record<string, string>;
  };
  tier: Tier;
  voiceTics: string[];
  /** co-op seat this suspect belongs to (1 or 2); undefined = either */
  seat?: 1 | 2;
  /** facts the judge watches for in THIS suspect's replies. Every key needs a
   *  keyDefs entry. Earned keys become run flags: they reveal findings, open
   *  named suspects, and flip strategies. */
  keys: string[];
  /** run-flag -> fallback strategy name. When a fact lands on the record
   *  (their own slip or another suspect's), THIS suspect's strategy flips on
   *  their next turn. Entries are checked in order; the LAST match wins, so
   *  author them from mild to cornered. */
  crossUnlocks?: Record<FlagKey, string>;
  /** hidden until this flag is set. Convention: the key earned when another
   *  suspect NAMES this person. Until then only the teaser shows. */
  hiddenUntil?: FlagKey;
  /** what the player sees before the unlock, e.g. "A tall fair man in a grey
   *  coat. No name yet." Required if hiddenUntil is set. */
  teaser?: string;
  /** verdict copy when THIS suspect is accused and wrong. Author it for
   *  reasonable-but-wrong accusations (the literal doer when the answer is
   *  the orderer, a complicit hand, a frightened witness) so the failure
   *  explains itself; falls back to verdictBeats.failed when absent. */
  failBeats?: string[];
}

/** A finding: one entry in the case file the player builds. Findings replace
 *  clues and evidence. They are pure information, written in the detective's
 *  voice; the player uses them by asking better questions. */
export interface Finding {
  title: string;
  text: string;
  /** the flag (an earnable key) that puts this finding in the file. Omit for
   *  findings on the desk from the start (the autopsy, the scene). */
  revealedBy?: FlagKey;
}

/** The authored solution, used to grade the player's typed report. `how` and
 *  `why` are canonical statements of mechanism and motive; the grader passes
 *  any answer that captures their core, in any words. */
export interface Solution {
  /** suspect key, or an extraWho key */
  who: string;
  how: string;
  why: string;
  /** WHO options that are not interviewable suspects (an off-screen
   *  mastermind, a no-charge outcome). They appear once their flag is set.
   *  `failBeats`: verdict copy when this entry is accused and wrong — for
   *  decoys the player could reasonably name (falls back to
   *  verdictBeats.failed when absent). */
  extraWho?: { key: string; label: string; revealedBy: FlagKey; failBeats?: string[] }[];
}

export interface CaseContent {
  slug: string;
  title: string;
  season: number;
  number: number;
  difficulty: number;
  tape: number;
  free: boolean;
  daily?: boolean;
  demo?: boolean; // landing-page playable-without-account demo
  coop?: {
    seats: 2;
    suspectSeats: Record<SuspectKey, 1 | 2>;
    soloTape: number;
  };
  /** damaged-tape effect: client redacts ~1/6 of the suspect's words to █ for
   *  atmosphere; the judge still sees the full text (Case 14). */
  redact?: boolean;
  brief: { body: string; photos: Photo[] };
  suspects: Record<SuspectKey, SuspectContent>;
  /** human-readable definition of every watched key, fed to the judge */
  keyDefs: Record<string, string>;
  findings: Record<string, Finding>;
  solution: Solution;
  redHerrings: string[];
  verdictBeats: { closed: string[]; failed: string[]; airtight: string[] };
  /** authored fork (Case 15): filing `culprit` as WHO yields an alternate
   *  ending. The option appears once `revealedBy` is set. */
  forkEnding?: {
    culprit: string;
    stamp: string;
    achievement: string;
    beats: string[];
    revealedBy: FlagKey;
  };
  /** 3 lead tiers: a nudge, a pointer, an exact question */
  leads?: [string, string, string];
  /** optional few-shot examples appended to the judge prompt */
  judgeFewShots?: string;
}

/** DB-level metadata (mirrors the `cases` table) */
export interface CaseMeta {
  slug: string;
  season: number;
  number: number;
  title: string;
  difficulty: number;
  isFree: boolean;
  isDaily: boolean;
  coop: boolean;
  tape: number;
  /** one-line pull shown on the precinct card and as the next-case tease */
  hook: string;
}
