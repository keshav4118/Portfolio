"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";

const ACCENT: Record<string, { line: string; text: string }> = {
  cyan: { line: "from-cyan-400/70 to-cyan-400/0", text: "text-cyan-300" },
  violet: { line: "from-violet-400/70 to-violet-400/0", text: "text-violet-300" },
  fuchsia: { line: "from-fuchsia-400/70 to-fuchsia-400/0", text: "text-fuchsia-300" },
  emerald: { line: "from-emerald-400/70 to-emerald-400/0", text: "text-emerald-300" },
  amber: { line: "from-amber-400/70 to-amber-400/0", text: "text-amber-300" },
  rose: { line: "from-rose-400/70 to-rose-400/0", text: "text-rose-300" },
  sky: { line: "from-sky-400/70 to-sky-400/0", text: "text-sky-300" },
  indigo: { line: "from-indigo-400/70 to-indigo-400/0", text: "text-indigo-300" },
};

const FILTERS = ["All", "Enterprise", "AI", "Platform", "Product"] as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { line, text } = ACCENT[project.accent] ?? ACCENT.cyan;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={project.featured ? "lg:col-span-3" : "lg:col-span-2"}
    >
      <TiltCard intensity={project.featured ? 5 : 7} className="group h-full">
        <div className="glass edge-glow relative flex h-full flex-col overflow-hidden rounded-2xl p-7">
          {/* top accent line */}
          <div
            className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${line}`}
          />

          <div className="tilt-layer flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] ${text}`}
                  >
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/45">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-white/45">{project.tagline}</p>
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on ${project.linkLabel}`}
                  className="shrink-0 rounded-lg border border-white/10 p-2 text-white/50 transition hover:border-white/25 hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              )}
            </div>

            <p className="mt-5 flex-1 text-[15px] leading-relaxed text-white/55">
              {project.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-ink-950/85 px-3 py-3.5 text-center">
                  <div className={`font-display text-lg font-semibold ${text}`}>
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/35">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-white/45 transition-colors group-hover:border-white/14"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-glow-violet/6 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Systems I've shipped"
          description="Production platforms and applied-AI builds — each one measured by what it actually changed, not by how it looked in a demo."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  filter === f ? "text-ink-950" : "text-white/50 hover:text-white/85"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-glow-cyan to-glow-violet"
                    transition={{ type: "spring", stiffness: 330, damping: 30 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
