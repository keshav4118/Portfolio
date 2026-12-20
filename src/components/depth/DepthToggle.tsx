"use client";

import { motion } from "framer-motion";
import { useDepth, type Depth } from "./DepthContext";
import { useHydrated } from "../ui/useHydrated";

const OPTIONS: { id: Depth; label: string; hint: string }[] = [
  { id: "brief", label: "Quick overview", hint: "60 seconds" },
  { id: "deep", label: "Engineering depth", hint: "architecture & trade-offs" },
];

/**
 * A two-state segmented control. Real <button>s with aria-pressed rather than a
 * radiogroup, so it is announced as a pressed/unpressed toggle by every screen
 * reader and exposed as a control — not as loose text — to anything crawling the
 * accessibility tree.
 */
export default function DepthToggle({ className = "" }: { className?: string }) {
  const { depth, setDepth } = useDepth();
  if (!useHydrated()) {
    return (
      <div data-print-hide className={className}>
        <a href="#systems" className="inline-block py-3 text-glow-cyan underline underline-offset-4">
          Browse projects
        </a>
      </div>
    );
  }

  return (
    <div data-print-hide className={className}>
      <div
        role="group"
        aria-label="Reading depth"
        className="inline-flex flex-wrap gap-2"
      >
        {OPTIONS.map((o) => {
          const active = depth === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => setDepth(o.id)}
              className={`relative min-h-11 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors fine:min-h-0 fine:text-[13px] ${
                active
                  ? "border-transparent text-ink-950"
                  : "border-white/14 text-white/70 hover:border-white/30 hover:text-white"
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
      <p className="mt-2 font-mono text-[12px] fine:text-[11px] text-white/58">
        Select Engineering depth to explore architecture decisions, tools and credentials.
      </p>
    </div>
  );
}
