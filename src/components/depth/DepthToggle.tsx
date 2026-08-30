"use client";

import { motion } from "framer-motion";
import { useDepth, type Depth } from "./DepthContext";

const OPTIONS: { id: Depth; label: string; hint: string }[] = [
  { id: "brief", label: "Recruiter", hint: "60 seconds" },
  { id: "deep", label: "Engineer", hint: "deep dive" },
];

export default function DepthToggle({ className = "" }: { className?: string }) {
  const { depth, setDepth } = useDepth();

  return (
    <div data-print-hide className={className}>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
        Choose your depth
      </p>
      <div
        role="radiogroup"
        aria-label="Reading depth"
        className="inline-flex rounded-full border border-white/12 bg-white/4 p-1"
      >
        {OPTIONS.map((o) => {
          const active = depth === o.id;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={active}
              onClick={() => setDepth(o.id)}
              className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                active ? "text-ink-950" : "text-white/70 hover:text-white/95"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="depth-pill"
                  transition={{ type: "spring", stiffness: 340, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-glow-cyan to-glow-violet"
                />
              )}
              <span className="relative">
                {o.label}
                <span className="ml-1.5 opacity-85">· {o.hint}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
