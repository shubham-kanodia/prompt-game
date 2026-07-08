import type { CaseMeta } from "./types";

// DB-level metadata for all 16 cases (Case 0 demo + Cases 1-15).
// Full authored content lives in the per-case files and loads on the server.
// isFree: Case 0 (demo) + Cases 1-3. Everything else is behind the paywall.
// `hook` is the one-line pull: precinct card + the next-case tease at verdict.
export const CASE_MANIFEST: CaseMeta[] = [
  { slug: "s1c0", season: 1, number: 0, title: "The Cloakroom", difficulty: 0, isFree: true, isDaily: false, coop: false, tape: 10,
    hook: "A jade lighter is gone, and the girl who checked the coats wants very much to be liked." },
  { slug: "s1c1", season: 1, number: 1, title: "Cold Storage", difficulty: 1, isFree: true, isDaily: false, coop: false, tape: 18,
    hook: "A barman dead in the cold room, and the only witness cannot stop talking." },
  { slug: "s1c2", season: 1, number: 2, title: "The Two Clocks", difficulty: 2, isFree: true, isDaily: false, coop: false, tape: 22,
    hook: "Two clocks stopped at the same minute. At most one of them is telling the truth." },
  { slug: "s1c3", season: 1, number: 3, title: "The Old Wing", difficulty: 3, isFree: true, isDaily: false, coop: false, tape: 24,
    hook: "The old wing burned with a guard inside, and the man who owns the ashes keeps smiling." },
  { slug: "s1c4", season: 1, number: 4, title: "The Understudy", difficulty: 4, isFree: false, isDaily: false, coop: false, tape: 26,
    hook: "The star died mid song. Three people were backstage, and one of them had rehearsed this." },
  { slug: "s1c5", season: 1, number: 5, title: "The Collector", difficulty: 5, isFree: false, isDaily: false, coop: true, tape: 30,
    hook: "Two men in two rooms, and neither will be the first to say the name." },
  { slug: "s2c6", season: 2, number: 6, title: "Dead Air", difficulty: 5, isFree: false, isDaily: false, coop: false, tape: 28,
    hook: "The ship's wireless went silent for forty seconds. That was long enough." },
  { slug: "s2c7", season: 2, number: 7, title: "The Numbers Girl", difficulty: 6, isFree: false, isDaily: false, coop: false, tape: 28,
    hook: "A man died behind a door locked from the outside, and the ledgers had been lying for months." },
  { slug: "s2c8", season: 2, number: 8, title: "Two Cabins", difficulty: 7, isFree: false, isDaily: false, coop: false, tape: 32,
    hook: "Identical twins, each swearing she is the other. One of them killed a blackmailer." },
  { slug: "s2c9", season: 2, number: 9, title: "The Confessor", difficulty: 7, isFree: false, isDaily: false, coop: false, tape: 30,
    hook: "He confessed before you asked a single question. The body says he is lying." },
  { slug: "s2c10", season: 2, number: 10, title: "Wren", difficulty: 8, isFree: false, isDaily: false, coop: false, tape: 34,
    hook: "The fixer himself, at last. He answers questions with questions, and two of his confessions will be lies." },
  { slug: "s3c11", season: 3, number: 11, title: "The Colleague", difficulty: 8, isFree: false, isDaily: false, coop: false, tape: 30,
    hook: "The most celebrated detective alive sits across the table, naming your tricks while a poisoner finishes her wine." },
  { slug: "s3c12", season: 3, number: 12, title: "The Archivist", difficulty: 8, isFree: false, isDaily: false, coop: true, tape: 32,
    hook: "The archivist is dead, one folder is ash, and the butler remembers everything. Word for word." },
  { slug: "s3c13", season: 3, number: 13, title: "Blackout", difficulty: 9, isFree: false, isDaily: false, coop: false, tape: 32,
    hook: "The lights went out for ten minutes. Three stories cover the dark, and one of them has a hole in it." },
  { slug: "s3c14", season: 3, number: 14, title: "The Whisper", difficulty: 9, isFree: false, isDaily: false, coop: false, tape: 34,
    hook: "The tape survived the flood. Most of the words did not." },
  { slug: "s3c15", season: 3, number: 15, title: "Testimony", difficulty: 10, isFree: false, isDaily: false, coop: false, tape: 40,
    hook: "The top of the house, at last. He knows you are coming, and he has an offer ready." },
];

export const CASE_META_BY_SLUG: Record<string, CaseMeta> = Object.fromEntries(
  CASE_MANIFEST.map((c) => [c.slug, c]),
);

/** The case after this one in play order, for the verdict-screen pull. */
export function nextCaseMeta(slug: string): CaseMeta | null {
  const i = CASE_MANIFEST.findIndex((c) => c.slug === slug);
  if (i === -1 || i + 1 >= CASE_MANIFEST.length) return null;
  return CASE_MANIFEST[i + 1];
}
