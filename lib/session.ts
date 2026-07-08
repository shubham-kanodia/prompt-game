import "server-only";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db, users } from "@/lib/db";
import { auth } from "@/lib/auth";

const COOKIE = "cid";

export interface Player {
  id: string;
  isAnonymous: boolean;
  name: string | null;
  username: string | null;
  xp: number;
  badgeRank: number;
}

/** Resolve the current player: a logged-in Google user if present, else an
 *  anonymous cookie-backed user row (created on first visit). */
export async function getPlayer(): Promise<Player> {
  const session = await auth().catch(() => null);
  if (session?.user?.id) {
    const row = await db.query.users.findFirst({
      where: eq(users.id, session.user.id),
    });
    if (row) {
      return {
        id: row.id,
        isAnonymous: false,
        name: row.name,
        username: row.username,
        xp: row.xp,
        badgeRank: row.badgeRank,
      };
    }
  }
  return getAnonPlayer();
}

export async function getAnonPlayer(): Promise<Player> {
  const jar = await cookies();
  let cid = jar.get(COOKIE)?.value;
  if (cid) {
    const existing = await db.query.users.findFirst({
      where: eq(users.cookieId, cid),
    });
    if (existing) {
      return {
        id: existing.id,
        isAnonymous: existing.isAnonymous,
        name: existing.name,
        username: existing.username,
        xp: existing.xp,
        badgeRank: existing.badgeRank,
      };
    }
  }
  cid = randomUUID();
  const [created] = await db
    .insert(users)
    .values({ cookieId: cid, isAnonymous: true, name: "Detective" })
    .returning();
  try {
    jar.set(COOKIE, cid, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
  } catch {
    // cookies() is read-only in some server contexts; the row still exists and
    // will be re-linked once a mutable context sets the cookie.
  }
  return {
    id: created.id,
    isAnonymous: true,
    name: created.name,
    username: created.username,
    xp: created.xp,
    badgeRank: created.badgeRank,
  };
}

/** Read-only player lookup that never creates a row (safe in RSC render). */
export async function peekPlayer(): Promise<Player | null> {
  const session = await auth().catch(() => null);
  if (session?.user?.id) {
    const row = await db.query.users.findFirst({
      where: eq(users.id, session.user.id),
    });
    if (row)
      return {
        id: row.id,
        isAnonymous: false,
        name: row.name,
        username: row.username,
        xp: row.xp,
        badgeRank: row.badgeRank,
      };
  }
  const jar = await cookies();
  const cid = jar.get(COOKIE)?.value;
  if (!cid) return null;
  const row = await db.query.users.findFirst({
    where: eq(users.cookieId, cid),
  });
  if (!row) return null;
  return {
    id: row.id,
    isAnonymous: row.isAnonymous,
    name: row.name,
    username: row.username,
    xp: row.xp,
    badgeRank: row.badgeRank,
  };
}
