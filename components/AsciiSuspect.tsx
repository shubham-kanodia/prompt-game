"use client";

import { useEffect, useState } from "react";

// An animated 1-bit ASCII suspect under a swinging interrogation lamp. The face
// reacts to composure: calm and smug when high, uneasy in the middle, wide-eyed
// and sweating when it breaks. In `live` mode (landing page) it runs its own
// slow breakdown loop and mutters nervous lines, so the hero feels alive with
// zero API calls. Purely presentational.

const NERVOUS_LINES = [
  "i... i don't know anything.",
  "why are you looking at me?",
  "i was nowhere near there.",
  "can i go now, detective?",
  "you can't prove a thing.",
  "okay. okay. maybe i saw something.",
  "please. it wasn't meant to happen.",
];

type Tier = "calm" | "uneasy" | "breaking";

function faceFor(tier: Tier, blink: boolean): string[] {
  const eyes = blink ? "-  -" : tier === "breaking" ? "O  O" : "o  o";
  const nose = tier === "breaking" ? "><" : "..";
  const mouth = tier === "calm" ? "\\__/" : tier === "uneasy" ? "----" : "(oo)";
  return [
    " .------.",
    ` | ${eyes} |`,
    ` |  ${nose}  |`,
    ` | ${mouth} |`,
    " '------'",
  ];
}

function Gauge({ value }: { value: number }) {
  const cells = 12;
  const filled = Math.max(0, Math.min(cells, Math.round((value / 100) * cells)));
  return (
    <span className="font-mono tracking-tighter whitespace-nowrap">
      [{"█".repeat(filled)}
      {"░".repeat(cells - filled)}]
    </span>
  );
}

export default function AsciiSuspect({
  composure,
  live = false,
  name,
  className = "",
}: {
  composure?: number;
  live?: boolean;
  name?: string;
  className?: string;
}) {
  const [blink, setBlink] = useState(false);
  const [tick, setTick] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);

  // Blink loop (both modes).
  useEffect(() => {
    if (reduce) return;
    let timer: ReturnType<typeof setTimeout>;
    const loop = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 130);
      timer = setTimeout(loop, 1800 + Math.random() * 2800);
    };
    timer = setTimeout(loop, 1400);
    return () => clearTimeout(timer);
  }, [reduce]);

  // Live breakdown clock: drives the self-oscillating stress in `live` mode.
  useEffect(() => {
    if (!live || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 750);
    return () => clearInterval(id);
  }, [live, reduce]);

  // Live muttering: type a nervous line, hold, wipe, next.
  useEffect(() => {
    if (!live || reduce) {
      if (reduce && live) setTyped(NERVOUS_LINES[0]);
      return;
    }
    const full = NERVOUS_LINES[lineIdx];
    if (typed.length < full.length) {
      const id = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 50);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setTyped("");
      setLineIdx((i) => (i + 1) % NERVOUS_LINES.length);
    }, 1900);
    return () => clearTimeout(id);
  }, [typed, lineIdx, live, reduce]);

  // Effective stress: a sawtooth buildup in live mode, otherwise real composure.
  const comp = live ? Math.max(4, 100 - ((tick * 8) % 116)) : composure ?? 100;
  const tier: Tier = comp > 66 ? "calm" : comp > 33 ? "uneasy" : "breaking";
  const face = faceFor(tier, blink);
  const beads = tier === "breaking" ? 2 : tier === "uneasy" ? 1 : 0;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Swinging lamp + cord over a soft pool of light. */}
      <div className="relative flex flex-col items-center">
        <pre
          className={`${reduce ? "" : "lamp-sway"} m-0 select-none text-center text-[10px] leading-[1.05] text-white/80`}
          aria-hidden
        >{`  |
  |
 (=)`}</pre>
        {/* light pool behind the head */}
        <div
          className="pointer-events-none absolute left-1/2 top-8 -z-0 h-32 w-40 -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.10), transparent)" }}
        />
      </div>

      {/* The face, with sweat beads that roll off when the suspect is rattled. */}
      <div className="relative">
        <pre
          className="m-0 select-none text-center text-base leading-[1.05] text-white"
          aria-hidden
        >
          {face.join("\n")}
        </pre>
        {!reduce &&
          Array.from({ length: beads }).map((_, i) => (
            <span
              key={i}
              className="sweat-drip absolute text-xs text-white/70"
              style={{
                top: "1.4em",
                left: i === 0 ? "0.4em" : "auto",
                right: i === 1 ? "0.4em" : "auto",
                animationDelay: `${i * 0.7}s`,
              }}
              aria-hidden
            >
              ,
            </span>
          ))}
      </div>

      {name && <div className="label mt-2 text-[11px]">{name}</div>}

      {/* Stress read-out. In live mode a nervous line types out beneath it. */}
      <div className="mt-1 flex items-center gap-2 text-xs">
        <span className="label text-[10px]">nerves</span>
        <span className={comp < 34 ? "tty-caret" : ""}>
          <Gauge value={100 - comp} />
        </span>
      </div>
      {live && (
        <div className="mt-2 h-5 max-w-[16rem] text-center text-xs text-white/80">
          <span className="wire">
            {typed}
            {!reduce && <span className="tty-caret" />}
          </span>
        </div>
      )}
    </div>
  );
}
