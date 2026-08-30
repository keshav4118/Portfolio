"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type TerminalLine = {
  text: string;
  kind?: "cmd" | "out" | "ok" | "warn" | "err" | "dim";
  /** ms to wait before this line appears */
  delay?: number;
};

const TONE: Record<NonNullable<TerminalLine["kind"]>, string> = {
  cmd: "text-white",
  out: "text-white/60",
  ok: "text-emerald-300",
  warn: "text-amber-300",
  err: "text-rose-300",
  dim: "text-white/55",
};

export default function Terminal({
  title,
  lines,
}: {
  title: string;
  lines: TerminalLine[];
}) {
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!running || shown >= lines.length) return;
    const wait = lines[shown]?.delay ?? (lines[shown]?.kind === "cmd" ? 420 : 170);
    timer.current = setTimeout(() => setShown((n) => n + 1), wait);
    return () => clearTimeout(timer.current);
  }, [shown, running, lines]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [shown]);

  const replay = useCallback(() => {
    clearTimeout(timer.current);
    setShown(0);
    setRunning(true);
  }, []);

  const done = shown >= lines.length;

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#07070f]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
        </span>
        <span className="ml-1.5 font-mono text-[12px] fine:text-[11px] text-white/62">{title}</span>
        <button
          onClick={replay}
          className="ml-auto rounded-md border border-white/10 px-2 py-1 font-mono text-[11.5px] fine:text-[10px] text-white/65 transition hover:border-white/25 hover:text-white/80"
        >
          {done ? "Replay" : "Running…"}
        </button>
      </div>

      <div
        ref={scroller}
        className="max-h-[280px] overflow-y-auto px-4 py-3.5 font-mono text-[13px] fine:text-[12px] leading-[1.75]"
      >
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap ${TONE[l.kind ?? "out"]}`}>
            {l.kind === "cmd" && <span className="mr-2 text-glow-cyan">$</span>}
            {l.text}
          </div>
        ))}
        {!done && <span className="caret inline-block text-glow-cyan">▊</span>}
      </div>
    </div>
  );
}
