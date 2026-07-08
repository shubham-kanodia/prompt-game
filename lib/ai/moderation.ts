// Lightweight local moderation for user-authored suspect secrets (DOCS §8.1).
// Blocks slurs / explicit sexual content / real-person targeting hints cheaply
// before anything is stored. Not a substitute for a full model pass, but keeps
// the free viral loop safe without per-create API cost.
const BLOCKLIST = [
  // (kept short; extend as needed) — obvious slurs/explicit terms
  "nigger",
  "faggot",
  "rape",
  "child porn",
  "cp ",
  "kill yourself",
  "kys",
];

export interface ModerationResult {
  ok: boolean;
  reason?: string;
}

export function moderateText(text: string): ModerationResult {
  const lower = text.toLowerCase();
  for (const bad of BLOCKLIST) {
    if (lower.includes(bad)) {
      return { ok: false, reason: "That won't pass the desk sergeant. Try again, cleaner." };
    }
  }
  return { ok: true };
}
