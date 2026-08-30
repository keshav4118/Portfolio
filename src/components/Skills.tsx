"use client";

import dynamic from "next/dynamic";
import { skillGroups, techSphere } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";

const TechSphere = dynamic(() => import("./three/TechSphere"), { ssr: false });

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
  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Toolkit"
          title="What I build with"
          description="Five years of Python backend depth, extended into agentic AI and hardened by DevSecOps habits."
          align="center"
        />

        {/* 3D tag sphere */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-6 h-[380px] w-full max-w-4xl sm:h-[480px]">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-violet/12 blur-[110px]" />
            <TechSphere />
          </div>
        </Reveal>

        {/* skill groups */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const a = ACCENT[group.accent];
            return (
              <Reveal key={group.title} delay={i * 0.07}>
                <TiltCard intensity={7} className="group h-full">
                  <div className="glass edge-glow relative h-full overflow-hidden rounded-2xl p-6">
                    <div
                      className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl ${a.glow}`}
                    />
                    <div className="tilt-layer">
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

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {group.skills.map((s) => (
                          <li
                            key={s}
                            className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-white/60 transition-colors hover:border-white/20 hover:text-white/90"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}

          {/* marquee filler card */}
          <Reveal delay={0.35}>
            <div className="glass relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
                  Always shipping
                </p>
                <p className="mt-4 font-display text-lg leading-snug text-white/85">
                  Measurable, auditable, tested — the same bar for a payroll run
                  and an LLM agent.
                </p>
              </div>
              <div className="marquee-mask relative -mx-6 mt-6 h-7 overflow-hidden">
                <div className="marquee-track absolute inset-y-0 left-0 flex gap-2">
                  {[...techSphere, ...techSphere].map((t, i) => (
                    <span
                      key={`${t}-${i}`}
                      className="whitespace-nowrap rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/45"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
