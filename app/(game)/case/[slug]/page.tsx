import Link from "next/link";
import { redirect } from "next/navigation";
import { getCase } from "@/content/cases";
import { getPlayer } from "@/lib/session";
import { canPlayCase } from "@/lib/entitlement";
import { toPublicCase } from "@/lib/game/public";

export const dynamic = "force-dynamic";

// The briefing: readable case file, dossiers, evidence locker. Reading before
// spending tape is rewarded (DOCS §10.2). Secrets never reach this projection.
export default async function Briefing({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) redirect("/precinct");

  const player = await getPlayer();
  const gate = await canPlayCase(player.id, slug);
  if (!gate.allowed) redirect("/paywall");

  const pub = toPublicCase(c!);

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <Link href="/precinct" className="label text-[color:var(--color-carbon)]">
        ← Back to cases
      </Link>

      <div className="paper mt-3 rounded-sm p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="label text-[color:var(--color-carbon)]">
              Season {pub.season}: Case {pub.number}
            </div>
            <h1 className="stamp-title mt-1 text-4xl">{pub.title}</h1>
          </div>
          <div className="label text-right text-[color:var(--color-carbon)]">
            {pub.tape} questions
          </div>
        </div>

        <div className="mt-4 border border-white bg-black p-3 shadow-[4px_4px_0_0_#fff]">
          <div className="label text-[color:var(--color-bulb)]">Your job</div>
          <p className="mt-1 text-sm text-[color:var(--color-ink)]">
            Question the {pub.suspects.length === 1 ? "suspect" : `${pub.suspects.length} suspects`} below.
            What they let slip lands in your findings{pub.lockedSuspects.length > 0
              ? ", and the moment somebody new gets named, they are brought in"
              : ""}. When you know the story, write your report: who you charge, how they
            did it, and why, in your own words. You have {pub.tape} questions. Use them well.
          </p>
        </div>

        <p className="mt-5 font-serif leading-relaxed">{pub.brief.body}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {pub.brief.photos.map((p) => (
            <div
              key={p.key}
              className="flex items-center gap-2 rounded-sm border border-[color:var(--color-carbon)]/40 px-2 py-1 text-xs"
            >
              {/* <span className="text-lg">{p.glyph ?? "🖼️"}</span> */}
              <span className="text-[color:var(--color-carbon)]">{p.caption}</span>
            </div>
          ))}
        </div>

        <h2 className="label mt-8 mb-2 text-[color:var(--color-carbon)]">The suspects</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {pub.suspects.map((s) => (
            <div key={s.key} className="rounded-sm border border-[color:var(--color-carbon)]/40 p-3">
              <div className="font-serif font-semibold">{s.name}</div>
              <div className="text-xs text-[color:var(--color-carbon)]">{s.identity}</div>
            </div>
          ))}
          {pub.lockedSuspects.map((s, i) => (
            <div
              key={`locked-${i}`}
              className="rounded-sm border border-dashed border-[color:var(--color-carbon)]/40 p-3"
            >
              <div className="font-serif font-semibold text-white/60">░░░░░░</div>
              <div className="text-xs text-[color:var(--color-carbon)]">{s.teaser}</div>
            </div>
          ))}
        </div>

        {pub.findings.length > 0 && (
          <>
            <h2 className="label mt-6 mb-2 text-[color:var(--color-carbon)]">
              What the police already hold
            </h2>
            <div className="flex flex-col gap-2">
              {pub.findings.map((f) => (
                <div key={f.key} className="text-sm">
                  <span className="font-semibold">{f.title}.</span>{" "}
                  <span className="text-[color:var(--color-carbon)]">{f.text}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mt-8">
          <Link
            href={`/case/${slug}/room`}
            className="btn btn--solid inline-flex px-6 py-3 text-sm"
          >
            Start the interview
          </Link>
        </div>
      </div>
    </main>
  );
}
