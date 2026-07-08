"use client";

import { useEffect, useState } from "react";
import Room from "./Room";
import { track } from "@/lib/analytics";

// Starts (or resumes) a run via /api/case/start, then hands the payload to the
// Room. Used by the landing demo (s1c0) and every real case room.
class StartError extends Error {
  upsell?: boolean;
  constructor(code: string, upsell?: boolean) {
    super(code);
    this.upsell = upsell;
  }
}

export default function CaseLauncher({
  slug,
  demo = false,
  solo = false,
}: {
  slug: string;
  demo?: boolean;
  solo?: boolean;
}) {
  const [start, setStart] = useState<Awaited<ReturnType<typeof load>> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [upsell, setUpsell] = useState(false);

  useEffect(() => {
    let cancelled = false;
    load(slug, solo)
      .then((d) => {
        if (cancelled) return;
        // Opened/started a case. `created` distinguishes a fresh run from a resume.
        track("game_start", { case_slug: slug, resumed: !d.created, demo });
        setStart(d);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        if (e instanceof StartError) {
          setError(e.message);
          setUpsell(Boolean(e.upsell));
          // The player hit a wall. This is the free->paid demand signal.
          if (e.message === "paywall" || e.message === "daily_limit") {
            track("paywall_hit", {
              reason: e.message === "paywall" ? "locked_case" : "daily_limit",
              case_slug: slug,
            });
          }
        } else {
          setError(e instanceof Error ? e.message : "start_failed");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug, solo]);

  if (error === "paywall") {
    return (
      <div className="mx-auto max-w-md p-8 text-center">
        <p className="text-[color:var(--color-ink)]">This case is locked.</p>
        <a href="/paywall" className="btn btn--solid mt-4 inline-flex px-5 py-2 text-sm">
          Unlock it
        </a>
      </div>
    );
  }
  if (error === "daily_limit") {
    return (
      <div className="mx-auto max-w-md p-8 text-center">
        {upsell ? (
          <>
            <p className="text-[color:var(--color-ink)]">
              You have used today&apos;s free interrogation.
            </p>
            <p className="mt-2 text-sm text-[color:var(--color-carbon)]">
              Unlock the full game for five interrogations a day and double the questions in
              every case.
            </p>
            <a href="/paywall" className="btn btn--solid mt-4 inline-flex px-5 py-2 text-sm">
              Unlock · $9.99
            </a>
          </>
        ) : (
          <>
            <p className="text-[color:var(--color-ink)]">
              You have reached today&apos;s limit of five interrogations.
            </p>
            <p className="mt-2 text-sm text-[color:var(--color-carbon)]">
              Come back tomorrow for five more.
            </p>
            <a href="/precinct" className="btn mt-4 inline-flex px-5 py-2 text-sm">
              Back to the precinct
            </a>
          </>
        )}
      </div>
    );
  }
  if (error) {
    return (
      <div className="p-8 text-center text-[color:var(--color-ink)]">
        Could not open the case. Please try again.
      </div>
    );
  }
  if (!start) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="label animate-pulse text-[color:var(--color-bulb)]">
          Opening the case file
        </div>
      </div>
    );
  }
  return <Room start={start} demo={demo} />;
}

async function load(slug: string, solo: boolean) {
  const res = await fetch("/api/case/start", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, solo }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new StartError(data.error ?? `start_failed_${res.status}`, data.upsell);
  }
  return res.json();
}
