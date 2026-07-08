import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { db, users } from "@/lib/db";
import { peekPlayer } from "@/lib/session";
import { rankName } from "@/lib/game/ranks";
import { ensureUsername } from "@/lib/username";
import UsernameEditor from "@/components/UsernameEditor";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leaderboard · CRACKED",
  description:
    "The best detectives in CRACKED, ranked by points earned closing cases. Sign in to climb the board and pick your own handle.",
  alternates: { canonical: "/leaderboard" },
};

export default async function Leaderboard() {
  const player = await peekPlayer();
  const me = player && !player.isAnonymous ? player : null;
  // Backfill a handle for players who signed in before usernames existed.
  const myUsername = me ? await ensureUsername(me.id).catch(() => me.username) : null;

  const rows = await db.query.users.findMany({
    where: eq(users.isAnonymous, false),
    orderBy: [desc(users.xp)],
    limit: 100,
    columns: { id: true, username: true, name: true, xp: true, badgeRank: true },
  });

  return (
    <>
    <main className="mx-auto w-full max-w-3xl px-4 pt-8 pb-16">
      <h1 className="stamp-title text-3xl">The Leaderboard</h1>
      <p className="mt-2 text-sm text-[color:var(--color-carbon)]">
        Ranked by points earned closing cases. Every airtight verdict climbs you higher.
      </p>

      {me && (
        <div className="mt-6">
          <UsernameEditor current={myUsername ?? me.username} />
        </div>
      )}

      {!me && (
        <p className="mt-6 text-sm text-[color:var(--color-carbon)]">
          Sign in to join the board and pick your own name.
        </p>
      )}

      <div className="paper mt-6 rounded-sm p-2">
        {rows.length === 0 ? (
          <p className="p-4 text-sm text-[color:var(--color-carbon)]">
            No detectives on the board yet. Be the first.
          </p>
        ) : (
          <ol className="divide-y divide-[color:var(--color-carbon)]/30">
            {rows.map((r, i) => {
              const label = r.username || r.name || "Detective";
              const mine = me?.id === r.id;
              return (
                <li
                  key={r.id}
                  className={`flex items-center gap-3 px-3 py-2 text-sm ${
                    mine ? "bg-[color:var(--color-ink)] text-[color:var(--color-paper)]" : ""
                  }`}
                >
                  <span className="w-8 shrink-0 text-right font-mono text-xs opacity-70">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-[family-name:var(--font-special-elite)]">
                    {label}
                    {mine && <span className="ml-2 text-[10px] uppercase opacity-70">you</span>}
                  </span>
                  <span className="label hidden text-[10px] sm:inline" style={{ opacity: 0.8 }}>
                    {rankName(r.badgeRank)}
                  </span>
                  <span className="w-16 shrink-0 text-right font-mono text-xs">{r.xp} pts</span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
      </main>
      <Footer />
    </>
  );
}
