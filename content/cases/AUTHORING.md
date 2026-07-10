# Authoring cases (findings model)

The game in one line: **interrogate suspects, watch the findings pile up,
suspects open the moment testimony names them, then write your report**
(WHO did it, plus HOW and WHY typed in the player's own words, graded by an
AI against the authored solution).

There are NO clues, NO deductions, NO evidence items, NO composure or stress
meters, NO confession counters. Reference implementations: `s1c0.ts` (the
teach) and `s1c1.ts` (hidden suspect opened by being named). The contract is
`types.ts`. Validate with `npx tsx scripts/validate-cases.ts`.

## Voice

Player-facing prose (brief, finding titles/text, teasers, leads, verdict
beats, solution text) is short-sentence, global-English, 1949 detective
register. It must sound human. NO em dashes anywhere in the file, ever.
Finding text is the detective's own case-file voice: state the fact, never
the conclusion.

## Keys

Each suspect carries `keys: string[]`: the facts the judge watches for in
that suspect's replies. Every key needs a `keyDefs` entry as concrete as a
statute ("X admits she lent the archive key on instruction"), and at least
the important ones need a `judgeFewShots` example. Keys are the ONLY
mechanism: an earned key becomes a run flag, and flags do three things:

1. reveal findings (`findings[k].revealedBy`)
2. open named suspects (`hiddenUntil`)
3. flip strategies (`crossUnlocks` on any suspect)

Suspects' strategies must make every key EARNABLE through plausible
questioning: if a key matters, the persona/strategy text must say when the
suspect gives it up (kindness, pressure, being confronted with facts on the
record, a deal, pride, etc.).

## Findings (5 to 10 per case)

One flat list replacing clues and evidence. 1 to 3 `revealedBy`-less start
findings (the autopsy, the scene, what the police already hold). The rest
reveal off keys. Old evidence items become findings: the register roll, the
steward's log, the dossier are things the police pull once testimony points
at them, so give each a `revealedBy` key and write the text as "we pulled
it, here is what it says". Not every finding must matter: one or two can be
true-but-useless colour (the red herrings made visible).

## Hidden suspects

`hiddenUntil` = the key earned when someone NAMES this person. The moment
the name lands, the chair opens. No other steps. `teaser` is required.
Unlockable suspects may be essential OR nearly useless; both are good, the
player should not be able to tell from the teaser.

## Strategy flips

All pacing runs through `crossUnlocks: { flag: fallbackName }`. A suspect
can flip on their own key (Lena folds after `took_lighter`) or on another
suspect's (the Collector is `cornered` once `saw_the_collector` is on the
record). Entries are checked in order and the LAST matching entry wins, so
author them mild to cornered. The killer's final fallback must allow a full
admission under sustained pressure, and must not fold in one question.

## Solution

```
solution: {
  who: "<suspect key or extraWho key>",
  how: "<canonical mechanism, 1-3 sentences>",
  why: "<canonical motive, 1-2 sentences>",
  extraWho: [{ key, label, revealedBy }],  // only for non-suspect answers
}
```

`how`/`why` are what the AI grader compares the player's typed report
against. Write them concrete and complete; the grader passes any phrasing
that captures the core. Non-suspect answers (an off-screen mastermind, a
no-charge outcome, the Case 15 deal) are `extraWho`, appearing once their
`revealedBy` flag is set. `forkEnding` also carries `revealedBy`.

## failBeats (wrong-accusation copy)

Both suspects and `extraWho` entries take an optional `failBeats: string[]`.
When that person is accused and wrong, these beats replace the generic
`verdictBeats.failed`. Author them for every reasonable-but-wrong
accusation — the literal doer when the answer is the orderer (Case 3's
Smoky, Case 5's arsonist), a complicit hand (Vera's second books), a
covered-for sibling (Marta's key), a frightened witness (Mrs Brandt) — so
the failure explains WHY that charge does not stick instead of showing
copy written for a different mistake. Keep `verdictBeats.failed` written
for the remaining wrong options.

## Leads

Tier 1 nudges who to talk to and how. Tier 2 names the question that opens
the case (who to get named, what to press). Tier 3 spells out the endgame
and reminds the player the report needs HOW and WHY in their own words.

## What is GONE (do not author these)

`clues`, `deductions`, `theory`, `chargeSheet`, `evidence`, `confessionKeys`,
`clueKeys`, `composureRules`, `startComposure`, `gatedBy`, `discoveredBy`,
empathy-lock trust counters. Kindness-cracks characters (Lena, Adela) are
now written directly into persona/strategy text: "if the detective is kind
and patient, you soften and give up X".
