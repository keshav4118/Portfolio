"use client";

import { motion } from "framer-motion";
import { CHAPTERS } from "./chapters";

/**
 * Fixed chapter progress indicator. The Scroll-Triggered Storytelling pattern
 * requires a progress indicator and a clear "you are here"; this is both.
 * Hidden below lg — the pattern also says simplify on mobile.
 */
export default function StoryRail({ active }: { active: number }) {
  return (
    <nav
      aria-label="Chapters"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ol className="flex flex-col gap-1">
        {CHAPTERS.map((c, i) => {
          const isActive = i === active;
          const isPast = i < active;
          return (
            <li key={c.id}>
              <a
                href={`#${c.section}`}
                className="group flex items-center gap-3 py-1.5 outline-none"
              >
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                      isActive
                        ? "scale-150"
                        : isPast
                          ? "bg-white/30"
                          : "bg-white/12 group-hover:bg-white/30"
                    }`}
                    style={isActive ? { backgroundColor: c.accent } : undefined}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="chapter-ring"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                      className="absolute inset-0 rounded-full border"
                      style={{ borderColor: `${c.accent}55` }}
                    />
                  )}
                </span>

                <span
                  className={`flex items-baseline gap-2 whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-70 group-focus-visible:opacity-100"
                  }`}
                >
                  <span
                    className="font-mono text-[11.5px] fine:text-[10px] tracking-[0.18em]"
                    style={{ color: isActive ? c.accent : "rgba(255,255,255,0.62)" }}
                  >
                    {c.index}
                  </span>
                  <span className="font-mono text-[12px] fine:text-[11px] text-white/55">{c.label}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
