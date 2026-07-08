"use client";

import { useEffect, useRef, useState } from "react";

// The CRACKED wordmark, typed onto the page one key at a time like a 1949
// typewriter: each letter slams in (`.key-strike`) with a trailing caret, then
// the caret fades once the line finishes. Composes `.stamp-title` so it inherits
// the inked rubber-stamp look. Respects prefers-reduced-motion by printing the
// whole word instantly (same pattern as Room.tsx's `reduceMotion`).
//
// All window reads happen in useEffect so the server and first client render
// agree (count = 0), avoiding a hydration mismatch.
export default function TypedTitle({
  text,
  className = "",
  startDelay = 250,
}: {
  text: string;
  className?: string;
  startDelay?: number;
}) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [instant, setInstant] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setInstant(true);
      setCount(text.length);
      setDone(true);
      return;
    }
    setInstant(false);
    setCount(0);
    setDone(false);
    let t = startDelay;
    for (let i = 1; i <= text.length; i++) {
      // Slight per-key variance so the rhythm feels struck, not metered.
      t += 90 + (i % 3) * 22 + (i % 2) * 14;
      timers.current.push(setTimeout(() => setCount(i), t));
    }
    // Let the caret blink a moment after the last letter, then retire it.
    timers.current.push(setTimeout(() => setDone(true), t + 900));
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [text, startDelay]);

  return (
    <div
      className={`stamp-title ${className}`}
      role="heading"
      aria-level={1}
      aria-label={text}
    >
      {/* Every letter reserves its space (visibility, not display) so the word
          never reflows; the caret is injected at the current typing point. */}
      {text.split("").map((ch, i) => (
        <span key={i}>
          {!done && i === count && (
            <span aria-hidden="true" className="tty-caret" />
          )}
          <span
            aria-hidden="true"
            className={!instant && i < count ? "key-strike" : undefined}
            // white-space:pre keeps spaces from collapsing inside inline-block
            // letters (e.g. "The Precinct").
            style={{ visibility: i < count ? "visible" : "hidden", whiteSpace: "pre" }}
          >
            {ch}
          </span>
        </span>
      ))}
      {!done && count >= text.length && (
        <span aria-hidden="true" className="tty-caret" />
      )}
    </div>
  );
}
