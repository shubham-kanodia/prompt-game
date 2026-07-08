import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users, accounts, sessions, verificationTokens } from "@/lib/db/schema";

// Auth.js v5, Google-only, sessions persisted in Postgres via the Drizzle
// adapter (DOCS §4). On first Google sign-in we merge any anonymous cookie
// progress into the authenticated user row.
export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens,
  }),
  session: { strategy: "database" },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) session.user.id = user.id;
      return session;
    },
  },
  events: {
    // A new authenticated user row is created by the adapter with
    // is_anonymous defaulting true; flip it and pull over anon progress.
    async signIn({ user }) {
      if (!user?.id) return;
      await db
        .update(users)
        .set({ isAnonymous: false })
        .where(eq(users.id, user.id));
      await mergeAnonProgress(user.id);
      // Give the player a default leaderboard handle they can edit later.
      const { ensureUsername } = await import("@/lib/username");
      await ensureUsername(user.id).catch(() => {});
    },
  },
});

/** Merge the anon cookie user's runs/xp into the signed-in user, then retire
 *  the anon row. Best-effort; failures never block sign-in. */
async function mergeAnonProgress(targetUserId: string) {
  try {
    const jar = await cookies();
    const cid = jar.get("cid")?.value;
    if (!cid) return;
    const anon = await db.query.users.findFirst({
      where: eq(users.cookieId, cid),
    });
    if (!anon || anon.id === targetUserId) return;
    const { mergeUsers } = await import("@/lib/game/merge");
    await mergeUsers(anon.id, targetUserId);
  } catch {
    /* best-effort */
  }
}
