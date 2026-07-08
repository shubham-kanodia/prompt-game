import type { CaseContent, Photo } from "@/content/cases/types";

// Client-safe projection of a case. Secrets, strategies, knowledge, keys and
// the solution NEVER cross this boundary (§14). Suspects the player has not
// heard named yet are reduced to a teaser; findings appear as they reveal.
export interface PublicSuspect {
  key: string;
  name: string;
  identity: string;
  seat?: 1 | 2;
}
export interface PublicLockedSuspect {
  /** what the player knows so far, e.g. "A tall fair man in a grey coat." */
  teaser: string;
}
export interface PublicFinding {
  key: string;
  title: string;
  text: string;
}
export interface PublicWho {
  key: string;
  label: string;
}
export interface PublicCase {
  slug: string;
  title: string;
  season: number;
  number: number;
  difficulty: number;
  tape: number;
  free: boolean;
  coop: boolean;
  redact: boolean;
  brief: { body: string; photos: Photo[] };
  suspects: PublicSuspect[];
  lockedSuspects: PublicLockedSuspect[];
  findings: PublicFinding[];
  /** authored findings not yet surfaced: "there is more to find" */
  findingsRemaining: number;
  /** WHO options for the report; grow as suspects open and facts land */
  who: PublicWho[];
}

export function suspectVisible(
  c: CaseContent,
  key: string,
  flags: Set<string>,
): boolean {
  const s = c.suspects[key];
  if (!s) return false;
  return !s.hiddenUntil || flags.has(s.hiddenUntil);
}

export function findingVisible(
  c: CaseContent,
  key: string,
  flags: Set<string>,
): boolean {
  const f = c.findings[key];
  if (!f) return false;
  return !f.revealedBy || flags.has(f.revealedBy);
}

/** WHO options for the report: every open suspect, plus extraWho entries and
 *  the fork option once their flags are on the record. */
export function whoOptions(c: CaseContent, flags: Set<string>): PublicWho[] {
  const out: PublicWho[] = Object.entries(c.suspects)
    .filter(([key]) => suspectVisible(c, key, flags))
    .map(([key, s]) => ({ key, label: s.name }));
  for (const w of c.solution.extraWho ?? []) {
    if (flags.has(w.revealedBy)) out.push({ key: w.key, label: w.label });
  }
  if (c.forkEnding && flags.has(c.forkEnding.revealedBy)) {
    // the fork label is authored via extraWho when it needs one; default label:
    if (!out.some((o) => o.key === c.forkEnding!.culprit)) {
      out.push({ key: c.forkEnding.culprit, label: "Take the deal and let it end" });
    }
  }
  return out;
}

export function toPublicCase(
  c: CaseContent,
  opts: { unlockedFlags?: Set<string> } = {},
): PublicCase {
  const flags = opts.unlockedFlags ?? new Set<string>();
  const findingKeys = Object.keys(c.findings).filter((k) => findingVisible(c, k, flags));

  return {
    slug: c.slug,
    title: c.title,
    season: c.season,
    number: c.number,
    difficulty: c.difficulty,
    tape: c.tape,
    free: c.free,
    coop: Boolean(c.coop),
    redact: Boolean(c.redact),
    brief: c.brief,
    suspects: Object.entries(c.suspects)
      .filter(([key]) => suspectVisible(c, key, flags))
      .map(([key, s]) => ({
        key,
        name: s.name,
        identity: s.identity,
        seat: s.seat,
      })),
    lockedSuspects: Object.entries(c.suspects)
      .filter(([key]) => !suspectVisible(c, key, flags))
      .map(([, s]) => ({ teaser: s.teaser ?? "Someone else is out there." })),
    findings: findingKeys.map((key) => ({
      key,
      title: c.findings[key].title,
      text: c.findings[key].text,
    })),
    findingsRemaining: Object.keys(c.findings).length - findingKeys.length,
    who: whoOptions(c, flags),
  };
}
