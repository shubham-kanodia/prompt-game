import Link from "next/link";
import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { getReport } from "@/lib/game/report";
import { db, caseRuns, leaderboardEntries } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ runId: string }>;
}): Promise<Metadata> {
  const { runId } = await params;
  const r = await getReport(runId);
  return {
    title: `CRACKED · ${r.title} · Grade ${r.grade}`,
    description: r.airtight
      ? `Solved ${r.title} airtight in ${r.tapeUsed} questions.`
      : `Solved ${r.title} in ${r.tapeUsed} questions.`,
  };
}

// Shareable report card (DOCS §8.4). Social image at ./opengraph-image.
export default async function Report({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;
  const r = await getReport(runId);

  const run = await db.query.caseRuns.findFirst({ where: eq(caseRuns.id, runId) });
  const board = run
    ? await db.query.leaderboardEntries.findMany({
        where: eq(leaderboardEntries.caseSlug, run.caseSlug),
        orderBy: [desc(leaderboardEntries.score)],
        limit: 5,
      })
    : [];

  if (!r.found) {
    return (
      <main className="mx-auto max-w-md p-10 text-center text-[color:var(--color-paper)]">
        No such case file.
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-4 py-10">
      <div className="paper w-full rounded-sm p-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="label text-[color:var(--color-carbon)]">Case Report</div>
            <div className="stamp-title text-3xl">{r.title}</div>
          </div>
          <div className="flex h-20 w-20 items-center justify-center border-4 border-white font-[family-name:var(--font-special-elite)] text-4xl text-white">
            {r.grade}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <Stat label="Status" value={r.status === "closed" ? "Closed" : r.status === "failed" ? "Failed" : "Open"} />
          <Stat label="Questions" value={`${r.tapeUsed}/${r.tapeBudget}`} />
          <Stat label="Score" value={r.score?.toString() ?? "-"} />
        </div>

        {r.factsOnRecord > 0 && (
          <div className="mt-3 grid grid-cols-1 gap-3 text-center">
            <Stat label="Facts put on the record" value={r.factsOnRecord.toString()} />
          </div>
        )}

        {board.length > 0 && (
          <div className="mt-6">
            <div className="label mb-1 text-[color:var(--color-carbon)]">Case leaderboard</div>
            <ol className="text-sm">
              {board.map((b, i) => (
                <li key={b.userId} className="flex justify-between border-b border-[color:var(--color-carbon)]/20 py-1">
                  <span>#{i + 1}</span>
                  <span className="text-[color:var(--color-carbon)]">{b.tapeUsed} questions · {b.score} pts</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8 flex gap-3">
          <Link href="/precinct" className="btn px-4 py-2 text-xs">
            Precinct
          </Link>
          <span className="ml-auto text-xs text-[color:var(--color-carbon)]">
            Share this card · cracked
          </span>
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-[color:var(--color-carbon)]/40 p-2">
      <div className="label text-[10px] text-[color:var(--color-carbon)]">{label}</div>
      <div className="font-serif text-lg">{value}</div>
    </div>
  );
}
