"use client";

import { useEffect, useRef, useState } from "react";

// Plain-English glossary for every game word a first-time player might not know.
// Written for people whose first language is not English: short words, no jargon.
export const GLOSSARY: Record<string, { label: string; text: string }> = {
  tape: {
    label: "Tape",
    text: "The number of questions you get in this case. Every question you ask uses one tape. When the tape runs out, all that is left is to write your report.",
  },
  lead: {
    label: "Lead",
    text: "A hint. If you get stuck, a lead points you the right way. It costs you some points, but it never costs money.",
  },
  struck: {
    label: "Struck from the record",
    text: "If you trick the suspect into breaking character (for example, by trying to jailbreak the AI), the answer does not count and you lose some tape.",
  },
  airtight: {
    label: "Airtight",
    text: "The best possible result. You named the right person AND your written how and why both held up. No lawyer can break it.",
  },
  findings: {
    label: "Findings",
    text: "Your case file. Every fact somebody lets slip lands here, along with what the police pull because of it. It fills up as people talk.",
  },
  report: {
    label: "Your report",
    text: "How the case ends. Pick who you charge, then write how and why in your own words. The wrong name fails the case. The right name with the how and why nailed goes down as airtight.",
  },
};

// Inline term with a plain-English meaning. Click / tap to toggle.
export default function Term({
  k,
  children,
}: {
  k: keyof typeof GLOSSARY;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  // Viewport-fixed position, computed when the popup opens. Fixed positioning
  // keeps the popup out of scrolling/overflow containers (the sidebar clips
  // absolutely-positioned children and grows a horizontal scrollbar).
  const [pos, setPos] = useState<{ top: number; left: number; above: boolean } | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  const entry = GLOSSARY[k];

  const place = () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const width = Math.min(window.innerWidth * 0.84, 320);
    const margin = 8;
    const left = Math.max(margin, Math.min(r.left, window.innerWidth - width - margin));
    // Prefer above the trigger; flip below when there is no headroom.
    const estHeight = 140;
    const above = r.top - estHeight - margin >= 0;
    setPos({ top: above ? r.top - margin : r.bottom + margin, left, above });
  };

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const dismiss = () => setOpen(false);
    document.addEventListener("pointerdown", close);
    // Any scroll or resize invalidates the fixed position; just close.
    window.addEventListener("scroll", dismiss, true);
    window.addEventListener("resize", dismiss);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", dismiss, true);
      window.removeEventListener("resize", dismiss);
    };
  }, [open]);

  if (!entry) return <>{children}</>;

  // Click / tap to toggle. This works the same on desktop and touch. (Hover
  // was unreliable on touch: tap fired mouseenter and click together and they
  // cancelled out.)
  return (
    <span ref={ref} className="term">
      <button
        type="button"
        className="term-trigger"
        aria-label={`What is ${entry.label}?`}
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!open) place();
          setOpen((o) => !o);
        }}
      >
        {children ?? entry.label}
      </button>
      {open && pos && (
        <span
          role="tooltip"
          className="term-pop"
          style={{
            top: pos.top,
            left: pos.left,
            transform: pos.above ? "translateY(-100%)" : undefined,
          }}
        >
          <span className="term-pop-title">{entry.label}</span>
          {entry.text}
        </span>
      )}
    </span>
  );
}
