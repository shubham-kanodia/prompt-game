"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PublicCase } from "@/lib/game/public";
import Term from "./Term";
import { track } from "@/lib/analytics";

interface StartPayload {
  runId: string;
  tapeUsed: number;
  tapeBudget: number;
  status: string;
  case: PublicCase;
  nextCase?: { slug: string; title: string; hook: string; free: boolean } | null;
}

interface Msg {
  id: string;
  role: "player" | "suspect" | "event";
  text: string;
  struck?: boolean;
  note?: string | null;
  streaming?: boolean;
}

type Stamp = "CLOSED" | "AIRTIGHT" | "FAILED" | "SEALED" | null;

// Neutral opening questions any first-time player can tap to get going.
const STARTERS = [
  "Where were you that night?",
  "Walk me through your evening, start to finish.",
  "Who else was around? Anyone you saw?",
];

let msgSeq = 0;
const nextId = () => `m${msgSeq++}`;

export default function Room({
  start,
  onClosed,
}: {
  start: StartPayload;
  demo?: boolean;
  onClosed?: (stamp: Stamp) => void;
}) {
  const [pub, setPub] = useState<PublicCase>(start.case);
  const [active, setActive] = useState(start.case.suspects[0]?.key ?? "");
  const [threads, setThreads] = useState<Record<string, Msg[]>>(() =>
    Object.fromEntries(start.case.suspects.map((s) => [s.key, [] as Msg[]])),
  );
  const [tapeUsed, setTapeUsed] = useState(start.tapeUsed);
  const [tapeBudget] = useState(start.tapeBudget);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [fruitless, setFruitless] = useState(0);
  const [leadTier, setLeadTier] = useState(0);
  const [verdict, setVerdict] = useState<null | {
    stamp: Stamp;
    beats: string[];
    score?: number;
    howPass?: boolean;
    whyPass?: boolean;
    graderNote?: string;
  }>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [findingsPulse, setFindingsPulse] = useState(false);
  // Report grading runs an AI call that can take a few seconds; `filing` drives a
  // full-panel loading state so the room is never silently frozen.
  const [filing, setFiling] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Diffing base for discovery lines. A ref, NOT the render value: pushing
  // messages inside a setState updater fires twice under StrictMode.
  const pubRef = useRef<PublicCase>(start.case);
  // Fire `first_question` once per run: activation signal (started vs. actually played).
  const askedRef = useRef(false);
  const tapeLeft = tapeBudget - tapeUsed;

  useEffect(() => {
    setReduceMotion(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    );
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [threads, active]);

  // Collapse the textarea back to one line after a question is sent.
  useEffect(() => {
    if (input === "" && inputRef.current) inputRef.current.style.height = "auto";
  }, [input]);

  const thread = threads[active] ?? [];
  const activeSuspect = pub.suspects.find((s) => s.key === active);

  const pushMsg = useCallback((key: string, msg: Msg) => {
    setThreads((t) => ({ ...t, [key]: [...(t[key] ?? []), msg] }));
  }, []);

  const patchMsg = useCallback((key: string, id: string, patch: Partial<Msg>) => {
    setThreads((t) => ({
      ...t,
      [key]: (t[key] ?? []).map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  }, []);

  /** Merge a refreshed public case and surface what changed: new findings in
   *  the file, a named suspect walking in. */
  const mergeCase = useCallback(
    (next: PublicCase | undefined) => {
      if (!next) return;
      const prev = pubRef.current;
      pubRef.current = next;

      const prevFindings = new Set(prev.findings.map((f) => f.key));
      const prevSus = new Set(prev.suspects.map((s) => s.key));
      const newFindings = next.findings.filter((f) => !prevFindings.has(f.key));
      const newSus = next.suspects.filter((s) => !prevSus.has(s.key));

      for (const f of newFindings) {
        pushMsg(active, {
          id: nextId(),
          role: "event",
          text: `New finding: ${f.title}`,
        });
      }
      for (const s of newSus) {
        pushMsg(active, {
          id: nextId(),
          role: "event",
          text: `They brought someone in. ${s.name} is waiting in the next room.`,
        });
        setThreads((t) => (t[s.key] ? t : { ...t, [s.key]: [] }));
      }
      if (newFindings.length || newSus.length) {
        setFindingsPulse(true);
        setTimeout(() => setFindingsPulse(false), 1800);
      }
      setPub(next);
    },
    [active, pushMsg],
  );

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy || tapeLeft <= 0) return;
    if (!askedRef.current) {
      askedRef.current = true;
      track("first_question", { case_slug: start.case.slug });
    }
    setBusy(true);
    setInput("");
    pushMsg(active, { id: nextId(), role: "player", text });
    const replyId = nextId();
    pushMsg(active, { id: replyId, role: "suspect", text: "", streaming: true });

    try {
      const res = await fetch("/api/interrogate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ runId: start.runId, suspectKey: active, text }),
      });
      if (!res.ok) {
        const msg =
          res.status === 429
            ? "(easy there. wait a moment, then ask again)"
            : "(no answer, try again)";
        patchMsg(active, replyId, { streaming: false, text: msg });
        return;
      }
      if (!res.body) throw new Error("no stream");
      await parseSSE(res.body, (event, data) => {
        if (event === "delta") {
          setThreads((t) => ({
            ...t,
            [active]: (t[active] ?? []).map((m) =>
              m.id === replyId ? { ...m, text: m.text + (data.t ?? "") } : m,
            ),
          }));
        } else if (event === "final") {
          setTapeUsed(data.tape);
          const progressed = Array.isArray(data.newKeys) && data.newKeys.length;
          setFruitless((f) => (progressed || data.struck ? 0 : f + 1));
          patchMsg(active, replyId, {
            streaming: false,
            struck: data.struck,
            note: data.judgeNote,
          });
          mergeCase(data.case);
        } else if (event === "error") {
          patchMsg(active, replyId, {
            streaming: false,
            text: "(no answer, try again)",
          });
        }
      });
    } catch {
      patchMsg(active, replyId, { streaming: false, text: "(no answer, try again)" });
    } finally {
      setBusy(false);
    }
  }, [input, busy, tapeLeft, active, start.runId, pushMsg, patchMsg, mergeCase]);

  const takeLead = useCallback(async () => {
    if (busy || leadTier >= 3) return;
    setBusy(true);
    setFruitless(0);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ runId: start.runId }),
      });
      const data = await res.json();
      if (res.ok && data.text) {
        setLeadTier(data.tier);
        pushMsg(active, { id: nextId(), role: "event", text: `Hint ${data.tier}: ${data.text}` });
      }
    } finally {
      setBusy(false);
    }
  }, [busy, leadTier, start.runId, active, pushMsg]);

  const fileReport = useCallback(
    async (who: string, how: string, why: string) => {
      setShowReport(false);
      setReportError(null);
      setFiling(true);
      setBusy(true);
      try {
        const res = await fetch("/api/accuse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ runId: start.runId, who, how, why }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.stamp) {
          // Grader hiccup or rate limit: keep the case open and let them refile.
          setReportError(
            res.status === 429
              ? "Too many tries in a short time. Wait a minute, then file again."
              : "Could not file the report just now. Please try again.",
          );
          setShowReport(true);
          return;
        }
        setVerdict({
          stamp: data.stamp,
          beats: data.beats ?? [],
          score: data.score,
          howPass: data.howPass,
          whyPass: data.whyPass,
          graderNote: data.graderNote,
        });
        // Finished the case. `verdict` shows how far they got (AIRTIGHT/CLOSED/FAILED).
        track("game_complete", { case_slug: start.case.slug, verdict: data.stamp });
        onClosed?.(data.stamp ?? null);
      } catch {
        setReportError("Could not file the report just now. Please try again.");
        setShowReport(true);
      } finally {
        setFiling(false);
        setBusy(false);
      }
    },
    [start.runId, onClosed],
  );

  const useStarter = useCallback((q: string) => {
    setInput(q);
    inputRef.current?.focus();
  }, []);

  if (verdict) {
    return (
      <Verdict
        verdict={verdict}
        reduceMotion={reduceMotion}
        runId={start.runId}
        nextCase={start.nextCase ?? null}
      />
    );
  }

  if (filing) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
        <div className="stamp-title text-2xl">Filing the report</div>
        <p className="label mt-3 text-[color:var(--color-bulb)]">
          The desk sergeant is reading it over
          <span className="tty-caret" />
        </p>
      </div>
    );
  }

  return (
    // px-4 matches the nav's inner container so the page gutters line up.
    <div className="mx-auto w-full max-w-6xl px-4 py-3 md:py-5">
      {/* Mobile: suspect strip; acts as tabs when there is more than one. */}
      <div
        className={`mb-3 gap-2 pb-1 md:hidden ${
          pub.suspects.length + pub.lockedSuspects.length > 1 ? "flex overflow-x-auto" : "grid"
        }`}
      >
        {pub.suspects.map((s) => (
          <button
            key={s.key}
            onClick={() => setActive(s.key)}
            className={`min-w-0 border bg-black px-3 py-2 text-left ${
              pub.suspects.length + pub.lockedSuspects.length > 1 ? "w-44 flex-none" : "w-full"
            } ${active === s.key ? "border-2 border-white" : "border-white/40"}`}
          >
            <div className="truncate text-sm font-semibold text-[color:var(--color-ink)]">{s.name}</div>
            <div className="truncate text-[10px] text-white/60">{s.identity}</div>
          </button>
        ))}
        {pub.lockedSuspects.map((s, i) => (
          <div
            key={`locked-${i}`}
            className="w-44 min-w-0 flex-none border border-dashed border-white/40 bg-black px-3 py-2 text-left"
          >
            <div className="truncate text-sm font-semibold text-white/60">░░░░░░</div>
            <div className="mt-0.5 truncate text-[10px] text-white/60">{s.teaser}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_1fr]">
        {/* LEFT column: desktop only. Suspects + findings, same height as the
            transcript so the columns stay level; scrolls inside itself. */}
        <aside className="hidden max-h-[860px] min-h-[24rem] flex-col gap-3 overflow-y-auto overflow-x-hidden pr-1 md:flex md:h-[calc(100dvh-7.5rem)] [&>*]:shrink-0">
          <div className="paper rounded-sm p-3">
            <div className="label text-carbon mb-2">Suspects</div>
            <div className="flex flex-col gap-2">
              {pub.suspects.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setActive(s.key)}
                  className={`border bg-black p-2 text-left ${
                    active === s.key ? "border-2 border-white" : "border-white/40 hover:border-white"
                  }`}
                >
                  <div className="font-semibold">
                    {active === s.key && <span className="mr-1">▸</span>}
                    {s.name}
                  </div>
                  <div className="text-xs">{s.identity}</div>
                </button>
              ))}
              {pub.lockedSuspects.map((s, i) => (
                <div key={`locked-${i}`} className="border border-dashed border-white/40 bg-black p-2 text-left">
                  <div className="font-semibold text-white/60">░░░░░░</div>
                  <div className="text-xs text-white/60">{s.teaser}</div>
                  <div className="label mt-1 text-[10px] text-white/40">
                    Get them named and they will be brought in.
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Findings pub={pub} pulse={findingsPulse} />
        </aside>

        {/* RIGHT: transcript + input. Fixed height so the transcript scrolls
            inside itself instead of growing the whole page. */}
        <section className="paper paper--folder flex h-[calc(100dvh-13.25rem)] max-h-[860px] min-h-[24rem] flex-col rounded-sm md:h-[calc(100dvh-7.5rem)]">
          <header className="flex items-center justify-between gap-2 border-b border-carbon/40 px-4 py-2">
            <div className="min-w-0">
              {/* Drop the white offset ghost here: at header size the doubled
                  stamp shadow reads as blurry duplicate text on phones. */}
              <div
                className="stamp-title truncate text-xl leading-none md:text-2xl"
                style={{ textShadow: "1px 1px 0 #000" }}
              >
                {pub.title}
              </div>
              <div className="label text-carbon mt-1 text-[11px]">
                Talking to {activeSuspect?.name}
              </div>
            </div>
            <button onClick={() => setShowSummary(true)} className="btn px-3 py-1 text-xs">
              Summary
            </button>
          </header>

          <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {thread.length === 0 && (
              <div className="text-carbon">
                <p className="italic">
                  {activeSuspect?.name} is sitting across the table. They are hiding something.
                  Ask a question to begin.
                </p>
                {/* Starter chips take a lot of vertical room on phones; keep the
                    room uncluttered there and offer them only on wider screens. */}
                <div className="mt-4 hidden md:block">
                  <div className="label mb-2 text-[11px]">Try one of these</div>
                  <div className="flex flex-wrap gap-2">
                    {STARTERS.map((q) => (
                      <button key={q} className="chip" onClick={() => useStarter(q)}>
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {thread.map((m) => (
              <Line key={m.id} m={m} reduceMotion={reduceMotion} redact={pub.redact} />
            ))}
          </div>

          <div className="border-t border-carbon/40 p-3">
            {fruitless >= 8 && leadTier < 3 && (
              <button
                onClick={takeLead}
                className="mb-2 w-full rounded-sm border border-dashed border-[color:var(--color-bulb)] px-3 py-2 text-left text-xs text-[color:var(--color-carbon)]"
              >
                <span style={{ color: "var(--color-bulb)" }} className="label">
                  Stuck?
                </span>{" "}
                Take a hint. It costs a few points, never money.
              </button>
            )}
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <TapeMeter used={tapeUsed} budget={tapeBudget} />
              {/* Mobile-only: findings drawer. Wrapped because the un-layered
                  .btn display rule beats Tailwind's md:hidden. */}
              <span className="md:hidden">
                <button
                  onClick={() => setDrawerOpen(true)}
                  className={`btn tap-sm px-2.5 py-1 text-[11px] ${findingsPulse ? "tty-caret" : ""}`}
                >
                  Findings ({pub.findings.length})
                </button>
              </span>
              <button
                onClick={takeLead}
                disabled={busy || leadTier >= 3}
                className="btn tap-sm px-2.5 py-1 text-[11px] disabled:opacity-40"
                title="Hints cost points, never money"
              >
                {leadTier >= 3 ? "No hints left" : "Hint"}
              </button>
              {/* Full-width on phones so it never crowds the edge; floats right
                  on desktop. */}
              <button
                onClick={() => setShowReport(true)}
                disabled={busy}
                className="btn btn--solid w-full px-4 py-2 text-sm disabled:opacity-50 sm:ml-auto sm:w-auto"
              >
                Write your report
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send();
              }}
              className="flex items-end gap-2"
            >
              <textarea
                ref={inputRef}
                value={input}
                rows={1}
                onChange={(e) => {
                  setInput(e.target.value);
                  const el = e.target;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
                }}
                onKeyDown={(e) => {
                  // Enter sends; Shift+Enter inserts a newline.
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
                disabled={busy || tapeLeft <= 0}
                placeholder={
                  tapeLeft <= 0 ? "No tape left. Write your report." : "Type your question"
                }
                className="max-h-40 min-w-0 flex-1 resize-none border border-white bg-black px-3 py-2 font-mono leading-snug text-white outline-none placeholder:text-white/50 focus:bg-white focus:text-black focus:placeholder:text-black/50"
              />
              <button
                type="submit"
                disabled={busy || tapeLeft <= 0 || !input.trim()}
                className="btn px-4 py-2 text-sm disabled:opacity-40"
              >
                {busy ? (
                  <span>
                    Sending<span className="tty-caret" />
                  </span>
                ) : (
                  "Ask"
                )}
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Mobile drawer: findings */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end bg-[color:var(--color-night)]/80 md:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="paper max-h-[85vh] overflow-y-auto rounded-t-lg p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="stamp-title text-xl">The case file</div>
              <button onClick={() => setDrawerOpen(false)} className="label text-carbon underline">
                Close
              </button>
            </div>
            <Findings pub={pub} pulse={false} />
          </div>
        </div>
      )}

      {showSummary && <SummaryModal pub={pub} onClose={() => setShowSummary(false)} />}

      {showReport && (
        <ReportSheet
          pub={pub}
          error={reportError}
          onCancel={() => setShowReport(false)}
          onSubmit={fileReport}
        />
      )}
    </div>
  );
}

/* ── the case file: findings pile up as people talk ─────────────── */

function Findings({ pub, pulse }: { pub: PublicCase; pulse: boolean }) {
  return (
    <div className={`paper p-3 ${pulse ? "tty-caret" : ""}`}>
      <div className="label mb-1">
        <Term k="findings">Findings</Term>
        {pub.findingsRemaining > 0 && (
          <span className="text-carbon"> · more to find</span>
        )}
      </div>
      <p className="text-carbon mb-2 text-[11px]">
        Everything on the record so far. It fills up as people talk. Your report at the
        end should square with it.
      </p>
      <div className="flex flex-col gap-2">
        {pub.findings.map((f) => (
          <div key={f.key} className="border border-white/40 p-2 text-xs">
            <div className="font-semibold">{f.title}</div>
            <div className="mt-0.5 text-white/80">{f.text}</div>
          </div>
        ))}
        {pub.findingsRemaining > 0 && (
          <div className="border border-dashed border-white/30 p-2 text-xs text-white/40">
            ??? somebody in this building knows more
          </div>
        )}
      </div>
    </div>
  );
}

// The case brief, re-openable mid-interrogation from the header.
function SummaryModal({ pub, onClose }: { pub: PublicCase; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[color:var(--color-night)]/80 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="paper max-h-[90vh] w-full max-w-lg overflow-y-auto p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="stamp-title text-2xl">{pub.title}</div>
          <button onClick={onClose} className="btn px-3 py-1 text-xs">
            Close
          </button>
        </div>
        <div className="label text-[color:var(--color-bulb)]">The case</div>
        <p className="mt-1 leading-relaxed">{pub.brief.body}</p>

        <div className="label text-carbon mt-4 mb-1">Your job</div>
        <p className="text-sm">
          Question people. What they let slip lands in your findings, and when somebody
          new gets named, they are brought in. When you know the story, write your
          report: who you charge, how they did it, and why, in your own words. You have {pub.tape}{" "}
          questions.
        </p>

        {pub.brief.photos.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {pub.brief.photos.map((p) => (
              <div key={p.key} className="flex items-center gap-2 border border-white/40 px-2 py-1 text-xs">
                <span className="text-lg">{p.glyph ?? "🖼️"}</span>
                <span className="text-carbon">{p.caption}</span>
              </div>
            ))}
          </div>
        )}

        <div className="label text-carbon mt-4 mb-1">In the room</div>
        <div className="flex flex-col gap-1">
          {pub.suspects.map((s) => (
            <div key={s.key} className="text-sm">
              <span className="font-semibold">{s.name}</span>{" "}
              <span className="text-carbon text-xs">· {s.identity}</span>
            </div>
          ))}
          {pub.lockedSuspects.map((s, i) => (
            <div key={`locked-${i}`} className="text-sm text-white/60">
              <span className="font-semibold">░░░░░░</span>{" "}
              <span className="text-xs">· {s.teaser}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Deterministic word blackout for the damaged-tape case (Case 14). Redacts
// only when the reply is complete, so the player reads fragments.
function redactText(text: string): string {
  return text
    .split(/(\s+)/)
    .map((tok) => {
      if (!/\w/.test(tok) || tok.length < 4) return tok;
      // hash the word so the same word blacks out consistently within a reply
      let h = 0;
      for (let i = 0; i < tok.length; i++) h = (h * 31 + tok.charCodeAt(i)) & 0xffff;
      return h % 6 === 0 ? "█".repeat(Math.min(tok.length, 8)) : tok;
    })
    .join("");
}

function Line({ m, reduceMotion, redact }: { m: Msg; reduceMotion: boolean; redact?: boolean }) {
  if (m.role === "player") {
    return (
      <p className="font-serif">
        <span className="label text-carbon mr-2">You</span>
        {m.text}
      </p>
    );
  }
  if (m.role === "event") {
    return (
      <p className="font-sans text-xs uppercase tracking-wide text-[color:var(--color-bulb)]">
        ▸ {m.text}
      </p>
    );
  }
  return (
    <div>
      <p
        className={`wire whitespace-pre-wrap ${m.streaming && !reduceMotion ? "tty-caret" : ""} ${
          m.struck ? "relative line-through opacity-60" : ""
        }`}
      >
        <span className="label mr-2 text-carbon no-underline">Them</span>
        {redact && !m.streaming && !m.struck ? redactText(m.text) : m.text}
      </p>
      {m.struck && (
        <p className="mt-1 font-sans text-xs uppercase tracking-wide text-[color:var(--color-stamp)]">
          ✕ <Term k="struck">Struck from the record</Term>. {m.note}
        </p>
      )}
    </div>
  );
}

function TapeMeter({ used, budget }: { used: number; budget: number }) {
  // Tape = questions left. Just the count; a 72-cell bar blew out the row.
  const left = budget - used;
  const low = left <= 3;
  return (
    <div className="flex items-baseline gap-2">
      <span className="label text-carbon">
        <Term k="tape">Tape</Term>
      </span>
      <span className="font-mono leading-none whitespace-nowrap">
        <span className={`text-lg font-bold ${low ? "underline" : ""} text-white`}>{left}</span>
        <span className="text-sm text-white/50">/{budget}</span>
      </span>
      <span className="label text-white/50 hidden sm:inline">left</span>
    </div>
  );
}

/* ── the report: WHO from the room, HOW and WHY in your own words ── */

function ReportSheet({
  pub,
  error,
  onCancel,
  onSubmit,
}: {
  pub: PublicCase;
  error?: string | null;
  onCancel: () => void;
  onSubmit: (who: string, how: string, why: string) => void;
}) {
  const [who, setWho] = useState(pub.who[0]?.key ?? "");
  const [how, setHow] = useState("");
  const [why, setWhy] = useState("");
  const ready = who && how.trim().length >= 8 && why.trim().length >= 8;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[color:var(--color-night)]/80 p-0 sm:items-center sm:p-4">
      <div className="paper max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-lg p-5 sm:rounded-sm">
        <div className="stamp-title text-2xl sm:text-3xl">
          <Term k="report">Your report</Term>
        </div>
        <p className="text-carbon mt-1 text-sm">
          Name them, then say how they did it and why, in your own words. The desk
          sergeant reads every word. Filing ends the case.
        </p>

        <div className="label text-carbon mt-4 mb-1">Who do you charge?</div>
        <div className="flex flex-col gap-1">
          {pub.who.map((c) => (
            <label key={c.key} className="flex items-center gap-2 text-sm">
              <input type="radio" name="who" checked={who === c.key} onChange={() => setWho(c.key)} />
              {c.label}
            </label>
          ))}
        </div>

        <div className="label text-carbon mt-4 mb-1">How did they do it?</div>
        <textarea
          value={how}
          onChange={(e) => setHow(e.target.value)}
          rows={3}
          placeholder="The method: what they did to the victim, where, when it matters."
          className="w-full resize-none border border-white bg-black px-3 py-2 font-mono text-sm leading-snug text-white outline-none placeholder:text-white/40 focus:bg-white focus:text-black focus:placeholder:text-black/40"
        />

        <div className="label text-carbon mt-3 mb-1">Why did they do it?</div>
        <textarea
          value={why}
          onChange={(e) => setWhy(e.target.value)}
          rows={2}
          placeholder="The motive: what they stood to gain, or to bury."
          className="w-full resize-none border border-white bg-black px-3 py-2 font-mono text-sm leading-snug text-white outline-none placeholder:text-white/40 focus:bg-white focus:text-black focus:placeholder:text-black/40"
        />

        <p className="text-carbon mt-2 text-[11px]">
          Wrong name and the case fails. The right name closes it; a report that also
          nails the how and the why goes down as <Term k="airtight">airtight</Term>.
        </p>

        {error && (
          <p className="mt-3 text-xs text-[color:var(--color-stamp)]">{error}</p>
        )}

        <div className="mt-5 flex gap-2">
          <button onClick={onCancel} className="btn px-4 py-2 text-sm">
            Not yet
          </button>
          <button
            onClick={() => onSubmit(who, how.trim(), why.trim())}
            disabled={!ready}
            className="btn btn--solid ml-auto px-5 py-2 text-sm disabled:opacity-40"
            title={ready ? "" : "Pick a name and write a line each for how and why"}
          >
            File it
          </button>
        </div>
      </div>
    </div>
  );
}

function Verdict({
  verdict,
  reduceMotion,
  runId,
  nextCase,
}: {
  verdict: {
    stamp: Stamp;
    beats: string[];
    score?: number;
    howPass?: boolean;
    whyPass?: boolean;
    graderNote?: string;
  };
  reduceMotion: boolean;
  runId: string;
  nextCase: { slug: string; title: string; hook: string; free: boolean } | null;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= verdict.beats.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), reduceMotion ? 200 : 1100);
    return () => clearTimeout(t);
  }, [shown, verdict.beats.length, reduceMotion]);

  const done = shown >= verdict.beats.length;
  const graded = verdict.stamp === "CLOSED" || verdict.stamp === "AIRTIGHT";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center p-6 text-center">
      <div className="paper paper--folder w-full p-6 sm:p-8">
        <div className="space-y-3 text-left">
          {verdict.beats.slice(0, shown).map((b, i) => (
            <p key={i}>{b}</p>
          ))}
        </div>
        {done && (
          <div className="mt-8 flex flex-col items-center">
            <div
              className={`${reduceMotion ? "" : "stamp-slam"} inline-block border-4 border-white bg-black px-8 py-3 font-[family-name:var(--font-special-elite)] text-4xl text-white sm:text-5xl`}
              style={{ textShadow: "3px 3px 0 #000, 4px 4px 0 #fff" }}
            >
              {verdict.stamp}
            </div>
            {graded && (
              <div className="mt-4 text-left text-sm">
                <div>
                  {verdict.howPass ? "✓" : "✗"} The how{" "}
                  <span className="text-carbon">
                    {verdict.howPass ? "holds up" : "did not hold up"}
                  </span>
                </div>
                <div>
                  {verdict.whyPass ? "✓" : "✗"} The why{" "}
                  <span className="text-carbon">
                    {verdict.whyPass ? "holds up" : "did not hold up"}
                  </span>
                </div>
                {verdict.graderNote && (
                  <p className="text-carbon mt-2 text-xs italic">
                    Desk sergeant: “{verdict.graderNote}”
                  </p>
                )}
              </div>
            )}
            {typeof verdict.score === "number" && (
              <div className="label mt-4">Score {verdict.score}</div>
            )}
            {verdict.stamp !== "FAILED" && (
              <a href={`/report/${runId}`} className="mt-3 text-xs underline">
                Share your report card
              </a>
            )}
            {/* The pull: one closed case hands you the next one. */}
            {verdict.stamp !== "FAILED" && nextCase && (
              <div className="mt-6 w-full border border-white p-4 text-left">
                <div className="label text-[color:var(--color-bulb)]">
                  A new file lands on your desk
                </div>
                <div className="mt-1 font-[family-name:var(--font-special-elite)] text-2xl">
                  {nextCase.title}
                </div>
                <p className="text-carbon mt-1 text-sm">{nextCase.hook}</p>
              </div>
            )}
            <div className="mt-6 flex gap-3">
              {verdict.stamp === "FAILED" ? (
                <>
                  <a href="" onClick={(e) => { e.preventDefault(); location.reload(); }} className="btn btn--solid">
                    Try again
                  </a>
                  <a href="/precinct" className="btn">
                    Back to the precinct
                  </a>
                </>
              ) : nextCase ? (
                <>
                  <a href={`/case/${nextCase.slug}`} className="btn btn--solid">
                    Open the next case
                  </a>
                  <a href="/precinct" className="btn">
                    The precinct
                  </a>
                </>
              ) : (
                <a href="/precinct" className="btn btn--solid">
                  Back to the precinct
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── SSE parser ─────────────────────────────────────────────────── */
async function parseSSE(
  body: ReadableStream<Uint8Array>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onEvent: (event: string, data: any) => void,
) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";
    for (const frame of frames) {
      const lines = frame.split("\n");
      let event = "message";
      let data = "";
      for (const line of lines) {
        if (line.startsWith("event:")) event = line.slice(6).trim();
        else if (line.startsWith("data:")) data += line.slice(5).trim();
      }
      if (!data) continue;
      try {
        onEvent(event, JSON.parse(data));
      } catch {
        /* ignore malformed frame */
      }
    }
  }
}
