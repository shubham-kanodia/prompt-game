import "server-only";
import { and, eq, ne } from "drizzle-orm";
import { db, users } from "@/lib/db";

// Player-chosen leaderboard handle. 3-20 chars, letters/digits/underscore.
export const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

export function validateUsername(raw: string): { ok: boolean; reason?: string } {
  const v = raw.trim();
  if (v.length < 3) return { ok: false, reason: "Too short. Use at least 3 characters." };
  if (v.length > 20) return { ok: false, reason: "Too long. Keep it under 21 characters." };
  if (!USERNAME_RE.test(v)) {
    return { ok: false, reason: "Use only letters, numbers, and underscores." };
  }
  return { ok: true };
}

/** Slugify a display name or email local-part into a username base. */
function baseFrom(seed: string | null): string {
  const cleaned = (seed ?? "")
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "");
  const trimmed = cleaned.slice(0, 16);
  return trimmed.length >= 3 ? trimmed : "detective";
}

async function isTaken(candidate: string, exceptUserId?: string): Promise<boolean> {
  const row = await db.query.users.findFirst({
    where: exceptUserId
      ? and(eq(users.username, candidate), ne(users.id, exceptUserId))
      : eq(users.username, candidate),
    columns: { id: true },
  });
  return Boolean(row);
}

/** Ensure a signed-in user has a username; derive a unique one if missing.
 *  Returns the current username. Best-effort, safe to call repeatedly. */
export async function ensureUsername(userId: string): Promise<string | null> {
  const u = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { username: true, name: true, email: true },
  });
  if (!u) return null;
  if (u.username) return u.username;

  const base = baseFrom(u.name ?? u.email);
  let candidate = base;
  // Try the plain base, then base + a few random suffixes.
  for (let i = 0; i < 6; i++) {
    if (!(await isTaken(candidate))) break;
    const suffix = Math.floor(1000 + Math.random() * 9000);
    candidate = `${base.slice(0, 15)}${suffix}`.slice(0, 20);
  }
  try {
    await db.update(users).set({ username: candidate }).where(eq(users.id, userId));
    return candidate;
  } catch {
    // Unique race: someone took it between the check and the write. Leave null;
    // the next call will retry with a fresh suffix.
    return null;
  }
}

/** Set a player's chosen username. Returns an error reason on validation or a
 *  taken conflict, else the saved value. */
export async function setUsername(
  userId: string,
  raw: string,
): Promise<{ ok: true; username: string } | { ok: false; reason: string; conflict?: boolean }> {
  const check = validateUsername(raw);
  if (!check.ok) return { ok: false, reason: check.reason! };
  const value = raw.trim();

  if (await isTaken(value, userId)) {
    return { ok: false, reason: "That name is taken. Try another.", conflict: true };
  }
  try {
    await db.update(users).set({ username: value }).where(eq(users.id, userId));
    return { ok: true, username: value };
  } catch {
    return { ok: false, reason: "That name is taken. Try another.", conflict: true };
  }
}
