// Content lint for the findings model. Checks every authored case for broken
// references, unreachable content, and prose rules.
// Run: npx tsx scripts/validate-cases.ts
// (Case files are imported directly; the registry index is server-only.)
import { s1c0 } from "../content/cases/s1c0";
import { s1c1 } from "../content/cases/s1c1";
import { s1c2 } from "../content/cases/s1c2";
import { s1c3 } from "../content/cases/s1c3";
import { s1c4 } from "../content/cases/s1c4";
import { s1c5 } from "../content/cases/s1c5";
import { s2c6 } from "../content/cases/s2c6";
import { s2c7 } from "../content/cases/s2c7";
import { s2c8 } from "../content/cases/s2c8";
import { s2c9 } from "../content/cases/s2c9";
import { s2c10 } from "../content/cases/s2c10";
import { s3c11 } from "../content/cases/s3c11";
import { s3c12 } from "../content/cases/s3c12";
import { s3c13 } from "../content/cases/s3c13";
import { s3c14 } from "../content/cases/s3c14";
import { s3c15 } from "../content/cases/s3c15";
import { CASE_MANIFEST } from "../content/cases/manifest";
import type { CaseContent } from "../content/cases/types";

const CASES: Record<string, CaseContent> = {
  s1c0, s1c1, s1c2, s1c3, s1c4, s1c5, s2c6, s2c7, s2c8, s2c9, s2c10,
  s3c11, s3c12, s3c13, s3c14, s3c15,
};

let errors = 0;
const err = (slug: string, msg: string) => {
  errors++;
  console.error(`  ✗ ${slug}: ${msg}`);
};

for (const [slug, c] of Object.entries(CASES)) {
  const suspectKeys = Object.keys(c.suspects);

  // 1. every watched key has a keyDef; keys are unique per case where shared
  //    meaning matters (shared keys across suspects are allowed by design).
  const allKeys = new Set<string>();
  for (const [sk, s] of Object.entries(c.suspects)) {
    if (!s.keys || s.keys.length === 0) err(slug, `suspect ${sk} watches no keys`);
    for (const k of s.keys) {
      allKeys.add(k);
      if (!c.keyDefs[k]) err(slug, `suspect ${sk} key ${k} missing keyDefs entry`);
    }
    if (s.hiddenUntil && !s.teaser) err(slug, `suspect ${sk} hiddenUntil without teaser`);
    for (const [flag, fb] of Object.entries(s.crossUnlocks ?? {})) {
      if (!s.strategies.fallbacks[fb])
        err(slug, `suspect ${sk} crossUnlocks -> missing fallback "${fb}"`);
      if (!allKeysEventually(c).has(flag))
        err(slug, `suspect ${sk} crossUnlocks flag ${flag} can never be earned`);
    }
  }

  // 2. REACHABILITY FIXPOINT: starting from the suspects visible at the
  //    start, expand the earnable-key set as named suspects open. Everything
  //    must be reachable: every suspect, every finding, the solution, the fork.
  const reachable = reachableKeys(c);
  for (const [sk, s] of Object.entries(c.suspects)) {
    if (s.hiddenUntil && !reachable.has(s.hiddenUntil))
      err(slug, `suspect ${sk} can never be opened (hiddenUntil ${s.hiddenUntil} unreachable)`);
  }
  let startFindings = 0;
  for (const [fk, f] of Object.entries(c.findings)) {
    if (!f.revealedBy) startFindings++;
    else if (!reachable.has(f.revealedBy))
      err(slug, `finding ${fk} can never surface (revealedBy ${f.revealedBy} unreachable)`);
  }
  if (startFindings === 0) err(slug, "no start finding; the desk would be empty on turn one");
  if (Object.keys(c.findings).length < 4) err(slug, "fewer than 4 findings");

  // 3. solution
  const extraKeys = new Set((c.solution.extraWho ?? []).map((w) => w.key));
  if (!suspectKeys.includes(c.solution.who) && !extraKeys.has(c.solution.who))
    err(slug, `solution.who ${c.solution.who} is neither a suspect nor an extraWho`);
  for (const w of c.solution.extraWho ?? []) {
    if (!reachable.has(w.revealedBy))
      err(slug, `extraWho ${w.key} can never appear (revealedBy ${w.revealedBy} unreachable)`);
  }
  if (suspectKeys.includes(c.solution.who)) {
    const s = c.suspects[c.solution.who];
    if (s.hiddenUntil && !reachable.has(s.hiddenUntil))
      err(slug, `the culprit ${c.solution.who} can never be opened`);
  }
  if (c.solution.how.trim().length < 40) err(slug, "solution.how is too thin to grade against");
  if (c.solution.why.trim().length < 20) err(slug, "solution.why is too thin to grade against");

  // 4. fork
  if (c.forkEnding && !reachable.has(c.forkEnding.revealedBy))
    err(slug, `forkEnding can never appear (revealedBy ${c.forkEnding.revealedBy} unreachable)`);

  // 5. every earnable key should DO something: reveal a finding, open a
  //    suspect, flip a strategy, or reveal a WHO option. Dead keys waste the
  //    judge's attention.
  for (const k of allKeys) {
    const used =
      Object.values(c.findings).some((f) => f.revealedBy === k) ||
      Object.values(c.suspects).some((s) => s.hiddenUntil === k) ||
      Object.values(c.suspects).some((s) => Object.keys(s.crossUnlocks ?? {}).includes(k)) ||
      (c.solution.extraWho ?? []).some((w) => w.revealedBy === k) ||
      c.forkEnding?.revealedBy === k;
    if (!used) err(slug, `key ${k} is watched but has no effect (no finding, unlock, or flip)`);
  }

  // 6. co-op wiring
  if (c.coop) {
    for (const sk of Object.keys(c.coop.suspectSeats)) {
      if (!c.suspects[sk]) err(slug, `coop.suspectSeats names unknown suspect ${sk}`);
      else if (c.suspects[sk].seat !== c.coop.suspectSeats[sk])
        err(slug, `coop seat mismatch for ${sk}`);
    }
  }

  // 7. no em dashes in any authored string (player-facing or grader-facing)
  const emDash = /—/;
  const scan = (where: string, text?: string) => {
    if (text && emDash.test(text)) err(slug, `em dash in ${where}`);
  };
  scan("brief.body", c.brief.body);
  c.brief.photos.forEach((p) => scan(`photo ${p.key}`, p.caption));
  Object.entries(c.findings).forEach(([k, f]) => {
    scan(`finding ${k} title`, f.title);
    scan(`finding ${k} text`, f.text);
  });
  Object.entries(c.suspects).forEach(([k, s]) => {
    scan(`suspect ${k} teaser`, s.teaser);
    scan(`suspect ${k} persona`, s.persona);
    scan(`suspect ${k} secret`, s.secret);
    scan(`suspect ${k} default strategy`, s.strategies.default);
    Object.entries(s.strategies.fallbacks).forEach(([fk, t]) =>
      scan(`suspect ${k} fallback ${fk}`, t),
    );
  });
  (c.leads ?? []).forEach((l, i) => scan(`lead ${i + 1}`, l));
  c.verdictBeats.closed.forEach((b, i) => scan(`closed beat ${i}`, b));
  c.verdictBeats.failed.forEach((b, i) => scan(`failed beat ${i}`, b));
  c.verdictBeats.airtight.forEach((b, i) => scan(`airtight beat ${i}`, b));
  scan("solution.how", c.solution.how);
  scan("solution.why", c.solution.why);

  // 8. manifest sync
  const meta = CASE_MANIFEST.find((m) => m.slug === slug);
  if (!meta) err(slug, "missing from manifest");
  else {
    if (meta.tape !== c.tape) err(slug, `tape mismatch: case ${c.tape} vs manifest ${meta.tape}`);
    if (meta.title !== c.title) err(slug, `title mismatch`);
    if (meta.coop !== Boolean(c.coop)) err(slug, `coop mismatch`);
  }
}

/** All keys any suspect watches, regardless of visibility. */
function allKeysEventually(c: CaseContent): Set<string> {
  const out = new Set<string>();
  for (const s of Object.values(c.suspects)) s.keys.forEach((k) => out.add(k));
  return out;
}

/** Fixpoint: keys earnable given that hidden suspects only open when their
 *  hiddenUntil key is earned by someone already open. */
function reachableKeys(c: CaseContent): Set<string> {
  const earned = new Set<string>();
  let changed = true;
  while (changed) {
    changed = false;
    for (const s of Object.values(c.suspects)) {
      const visible = !s.hiddenUntil || earned.has(s.hiddenUntil);
      if (!visible) continue;
      for (const k of s.keys) {
        if (!earned.has(k)) {
          earned.add(k);
          changed = true;
        }
      }
    }
  }
  return earned;
}

console.log(`\nChecked ${Object.keys(CASES).length} cases (findings model).`);
if (errors) {
  console.error(`${errors} problem${errors === 1 ? "" : "s"} found.`);
  process.exit(1);
}
console.log("All cases are sound: every suspect, finding, and solution is reachable.");
