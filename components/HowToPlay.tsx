"use client";

import { useEffect, useState } from "react";

const STEPS = [
  {
    n: "1",
    title: "Ask questions",
    body: "Every suspect is an AI that is hiding the truth. Type anything. Kindness opens some people; pressure opens others.",
  },
  {
    n: "2",
    title: "Watch the findings",
    body: "What they let slip lands in your case file, and the moment somebody new gets named, they are brought in for questioning.",
  },
  {
    n: "3",
    title: "Write your report",
    body: "Name who you charge, then write how and why in your own words. The right story, well told, closes the case airtight.",
  },
];

// First-run explainer. Shows once, then remembers you dismissed it.
// Pass `variant="inline"` for a light card, or default for the full panel.
export default function HowToPlay({
  storageKey = "cracked_howto_v1",
  forceOpen = false,
}: {
  storageKey?: string;
  forceOpen?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setOpen(true);
      return;
    }
    try {
      setOpen(localStorage.getItem(storageKey) !== "1");
    } catch {
      setOpen(true);
    }
  }, [storageKey, forceOpen]);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(storageKey, "1");
    } catch {
      /* ignore */
    }
  }

  if (!open) return null;

  return (
    <div className="paper mb-5 rounded-sm p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="label text-[color:var(--color-carbon)]">New here? How to play</div>
        <button
          onClick={dismiss}
          className="label text-[color:var(--color-carbon)] underline"
        >
          Got it
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="flex gap-3">
            <div className="flex h-7 w-7 flex-none items-center justify-center border border-white font-[family-name:var(--font-special-elite)] text-white">
              {s.n}
            </div>
            <div>
              <div className="font-serif font-semibold">{s.title}</div>
              <p className="mt-0.5 text-sm text-[color:var(--color-carbon)]">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
