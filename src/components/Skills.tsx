"use client";

import { useId, useState } from "react";
import { skillGroups, techSphere } from "@/data/site";
import { motion } from "framer-motion";
import BrandIcon from "./ui/BrandIcon";
import { useDepth } from "./depth/DepthContext";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";

const ICONS: Record<string, React.ReactNode> = {
  server: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.9 4.9L19 9.8l-5.1 1.9L12 17l-1.9-5.3L5 9.8l5.1-1.9L12 3Z" />
      <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.4-7.5 9.5-4.4-1.1-7.5-4.9-7.5-9.5V6L12 3Z" />
      <path d="m9.2 12 2 2 3.6-3.8" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
      <path d="m3.5 17 8.5 4.5 8.5-4.5" />
    </>
  ),
};

const ACCENT: Record<string, { text: string; ring: string; glow: string }> = {
  cyan: { text: "text-cyan-300", ring: "ring-cyan-400/25", glow: "bg-cyan-400/12" },
  violet: { text: "text-violet-300", ring: "ring-violet-400/25", glow: "bg-violet-400/12" },
  fuchsia: { text: "text-fuchsia-300", ring: "ring-fuchsia-400/25", glow: "bg-fuchsia-400/12" },
  emerald: { text: "text-emerald-300", ring: "ring-emerald-400/25", glow: "bg-emerald-400/12" },
  amber: { text: "text-amber-300", ring: "ring-amber-400/25", glow: "bg-amber-400/12" },
};

export default function Skills() {
  const [open, setOpen] = useState<string | null>(null);
  const uid = useId().replace(/:/g, "");
  const { deep } = useDepth();
  // The four that lead each group are enough to place me. The rest is one
  // click away — a wall of forty logos reads as keyword stuffing.
  // Depth chooses the default; an explicit click wins from then on.
  const [override, setOverride] = useState<boolean | null>(null);
  const showAll = override ?? deep;
  const setShowAll = (v: boolean) => setOverride(v);

  return (
    <section id="skills" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Toolkit"
          title="What I build with"
          description="Hover, focus or tap any tile to see what I actually used it for."
          beat="Earned through the systems above, not collected."
        />

        {/* the shared stage holds the tag sphere for this chapter — this block
            reserves the room it needs and stays empty of its own content */}
        <div aria-hidden className="pointer-events-none h-16 w-full lg:h-64" />

        {/* skill groups */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const a = ACCENT[group.accent];
            return (
              <Reveal key={group.title} delay={i * 0.07}>
                <div className="group h-full">
                  <div className="glass edge-glow relative h-full rounded-2xl p-6">
                    <div
                      className={`pointer-events-none absolute -right-4 -top-4 h-32 w-32 rounded-full blur-3xl ${a.glow}`}
                    />
                    <div>
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ${a.ring}`}
                      >
                        <svg
                          className={`h-5 w-5 ${a.text}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {ICONS[group.icon]}
                        </svg>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-white">
                        {group.title}
                      </h3>

                      <ul className="mt-4 grid grid-cols-2 gap-1.5">
                        {(showAll
                          ? group.skills
                          : group.skills.filter((sk) => sk.core)
                        ).map((s) => {
                          const key = `${group.title}:${s.name}`;
                          const isOpen = open === key;
                          return (
                            <li key={s.name} className="relative">
                              <button
                                type="button"
                                onMouseEnter={() => setOpen(key)}
                                onMouseLeave={() => setOpen(null)}
                                onFocus={() => setOpen(key)}
                                onBlur={() => setOpen(null)}
                                // A tap fires focus *then* click; toggling here
                                // would close what focus just opened. Opening is
                                // idempotent — blur, leaving, or another tile closes it.
                                onClick={() => setOpen(key)}
                                onTouchStart={() => setOpen(key)}
                                aria-describedby={isOpen ? `tip-${uid}-${key}` : undefined}
                                className={`flex w-full items-center gap-2 rounded-lg border min-h-11 fine:min-h-0 px-2 py-1.5 text-left transition-colors ${
                                  isOpen
                                    ? `border-white/22 bg-white/8 ${a.text}`
                                    : "border-white/8 bg-white/4 text-white/60 hover:border-white/18 hover:text-white/90"
                                }`}
                              >
                                <BrandIcon
                                  slug={s.icon}
                                  name={s.name}
                                  className={`h-3.5 w-3.5 shrink-0 ${isOpen ? "" : a.text}`}
                                />
                                <span className="truncate font-mono text-[11.5px] fine:text-[10.5px]">
                                  {s.name}
                                </span>
                              </button>

                              {isOpen && (
                                <motion.span
                                  id={`tip-${uid}-${key}`}
                                  role="tooltip"
                                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  transition={{ duration: 0.16 }}
                                  className="pointer-events-none absolute bottom-[calc(100%+7px)] left-0 z-30 block w-[215px] rounded-lg border border-white/12 bg-ink-800 px-3 py-2 text-[12.5px] fine:text-[11.5px] leading-snug text-white/85 shadow-xl shadow-black/60"
                                >
                                  {s.use}
                                </motion.span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}

          {/* marquee filler card */}
          <Reveal delay={0.35}>
            <div className="glass relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl p-6">
              <div>
                <p className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/58">
                  How I use it
                </p>
                <p className="mt-4 font-display text-lg leading-snug text-white/85">
                  Measurable, auditable, tested — the same bar for a payroll run
                  and an LLM agent.
                </p>

                <dl className="mt-6 space-y-3">
                  {[
                    { k: "Every claim", v: "backed by a test or a benchmark" },
                    { k: "Every write", v: "idempotent and replay-safe" },
                    { k: "Every release", v: "gated on scanners, not opinions" },
                  ].map((row) => (
                    <div key={row.k} className="border-l border-white/10 pl-3">
                      <dt className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-wider text-glow-cyan/70">
                        {row.k}
                      </dt>
                      <dd className="mt-0.5 text-[14px] fine:text-[13px] text-white/50">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* purely decorative repetition — the real list is the tiles above */}
              <div aria-hidden="true" className="marquee-mask relative -mx-6 mt-6 h-7 overflow-hidden">
                <div className="marquee-track absolute inset-y-0 left-0 flex gap-2">
                  {[...techSphere, ...techSphere].map((t, i) => (
                    <span
                      key={`${t}-${i}`}
                      className="whitespace-nowrap rounded-md bg-white/5 px-2.5 py-1 font-mono text-[12px] fine:text-[11px] text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 rounded-full border min-h-11 fine:min-h-0 px-4 py-2 font-mono text-[13px] fine:text-[12px] transition-colors"
              style={{
                borderColor: "rgb(var(--chapter-rgb) / 0.32)",
                color: "var(--chapter-text)",
              }}
            >
              {showAll ? "Show the essentials" : "Explore the full toolkit"}
              <motion.svg
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </motion.svg>
            </button>
            <span className="font-mono text-[12px] fine:text-[11px] text-white/45">
              {showAll ? "everything" : "the four that lead each group"}
            </span>
          </div>
        </Reveal>

        <ChapterOutro
          line="Tools are a claim too. The next section is the part you can check yourself."
          href="#certifications"
          cta="Verify all of it"
        />
      </div>
    </section>
  );
}
