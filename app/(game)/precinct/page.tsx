import Link from "next/link";
import { eq } from "drizzle-orm";
import { db, caseRuns } from "@/lib/db";
import { CASE_MANIFEST } from "@/content/cases/manifest";
import { authoredSlugs } from "@/content/cases";
import { peekPlayer } from "@/lib/session";
import { hasEntitlement } from "@/lib/entitlement";
import { rankName } from "@/lib/game/ranks";
import type { Metadata } from "next";
import HowToPlay from "@/components/HowToPlay";
import TypedTitle from "@/components/TypedTitle";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Precinct",
  description:
    "Pick a case and start interrogating. Sixteen AI suspects across three seasons, from a stolen lighter to the man at the top. Levels 0 to 3 are free.",
  alternates: { canonical: "/precinct" },
};

// One line of arc per season so the case list reads as a journey, not a menu.
const SEASON_ARCS: Record<number, { place: string; arc: string }> = {
  1: { place: "The Hotel Meridian", arc: "Small crimes with one shadow behind them. Somebody pays for every job in this hotel." },
  2: { place: "The SS Aurelia", arc: "The fixer ran when the hotel got warm. You follow him onto the water." },
  3: { place: "Blackwood Manor", arc: "Every thread you have pulled ends at one house, and the man at the top knows you are coming." },
};

export default async function Precinct() {
  const player = await peekPlayer();
  const owns = player ? await hasEntitlement(player.id) : false;
  const authored = new Set(authoredSlugs());

  // The player's best outcome per case: airtight > closed > failed > none.
  const best = new Map<string, "airtight" | "closed" | "failed">();
  if (player) {
    const runs = await db.query.caseRuns.findMany({
      where: eq(caseRuns.userId, player.id),
    });
    for (const r of runs) {
      const cur = best.get(r.caseSlug);
      const mine =
        r.status === "closed" ? (r.airtight ? "airtight" : "closed") : r.status === "failed" ? "failed" : null;
      if (!mine) continue;
      const rank = { airtight: 3, closed: 2, failed: 1 } as const;
      if (!cur || rank[mine] > rank[cur]) best.set(r.caseSlug, mine);
    }
  }
  // The next case to play: first playable one the player has not closed.
  const upNext = CASE_MANIFEST.find((c) => {
    const status = best.get(c.slug);
    const playable = (c.isFree || owns) && authored.has(c.slug);
    return playable && c.number > 0 && status !== "closed" && status !== "airtight";
  })?.slug;

  const seasons = [1, 2, 3];
  return (
    <>
    <main className="mx-auto min-h-screen max-w-6xl px-4 pt-8 pb-24">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <TypedTitle text="The Precinct" className="text-4xl" startDelay={150} />

          <p className="text-sm text-[color:var(--color-carbon)]">
            Pick a case to open. Each one is a new suspect to break.
          </p>
        </div>
        <div className="text-right text-[color:var(--color-paper)]">
          <div className="label text-[color:var(--color-bulb)]">
            {player ? rankName(player.badgeRank) : "Rookie"}
          </div>
          <div className="text-xs text-[color:var(--color-carbon)]">
            {player ? `${player.xp} points` : "no rank yet"}
          </div>
          {!owns && (
            <Link href="/paywall" className="mt-1 inline-block text-xs underline" style={{ color: "var(--color-bulb)" }}>
              Unlock every case
            </Link>
          )}
        </div>
      </header>

      <HowToPlay />

      {seasons.map((season) => (
        <section key={season} className="mb-8">
          <h2 className="label text-[color:var(--color-paper)]">
            Season {season}: {SEASON_ARCS[season]?.place}
          </h2>
          <p className="mb-3 mt-0.5 text-xs text-[color:var(--color-carbon)]">
            {SEASON_ARCS[season]?.arc}
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_MANIFEST.filter((c) => c.season === season && c.number > 0).map((c) => {
              const unlocked = c.isFree || owns;
              const playable = unlocked && authored.has(c.slug);
              const status = best.get(c.slug);
              const isNext = c.slug === upNext;
              return (
                <div
                  key={c.slug}
                  className={`paper relative p-4 ${playable ? "lift" : "opacity-70"} ${
                    isNext ? "border-2 border-[color:var(--color-bulb)]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="label text-[color:var(--color-carbon)]">
                      Case {c.number}
                      {isNext && (
                        <span className="ml-2" style={{ color: "var(--color-bulb)" }}>
                          ▸ up next
                        </span>
                      )}
                    </div>
                    <div className="label text-[10px] text-[color:var(--color-carbon)]">
                      Level {c.difficulty}: {c.tape} questions
                    </div>
                  </div>
                  <div className="mt-1 font-[family-name:var(--font-special-elite)] text-xl">
                    {c.title}
                  </div>
                  <p className="mt-1 text-xs text-[color:var(--color-carbon)]">{c.hook}</p>
                  <div className="mt-3">
                    {playable ? (
                      <Link
                        href={`/case/${c.slug}`}
                        className="btn btn--solid inline-flex px-3 py-1.5 text-xs"
                      >
                        {c.coop ? "Open (2 players)" : "Open case"}
                      </Link>
                    ) : !unlocked ? (
                      <Link href="/paywall" className="text-xs text-[color:var(--color-stamp)] underline">
                        Unlock to play
                      </Link>
                    ) : (
                      <span className="text-xs text-[color:var(--color-carbon)] italic">
                        Coming soon
                      </span>
                    )}
                  </div>
                  {status ? (
                    <span
                      className={`absolute -right-1 -top-1 rotate-6 border-2 px-1.5 py-0.5 text-[9px] uppercase tracking-wider ${
                        status === "failed"
                          ? "border-[color:var(--color-stamp)] text-[color:var(--color-stamp)]"
                          : "border-white text-white"
                      }`}
                    >
                      {status === "airtight" ? "Airtight" : status === "closed" ? "Closed" : "Open again"}
                    </span>
                  ) : (
                    c.isFree && (
                      <span className="absolute -right-1 -top-1 rotate-6 border border-[color:var(--color-wire)] px-1.5 py-0.5 text-[9px] uppercase tracking-wider" style={{ color: "var(--color-wire)" }}>
                        Free
                      </span>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      </main>
      <Footer />
    </>
  );
}
