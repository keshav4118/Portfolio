"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import TiltCard from "./ui/TiltCard";
import Modal from "./ui/Modal";
import FlowDiagram from "./diagrams/FlowDiagram";
import ScrollableDiagram from "./diagrams/ScrollableDiagram";
import { FLOWS } from "./diagrams/flows";
import { Demo } from "./demos/demoData";

const ACCENT: Record<string, { line: string; text: string; ring: string }> = {
  cyan: { line: "from-cyan-400/70 to-cyan-400/0", text: "text-cyan-300", ring: "ring-cyan-400/25" },
  violet: { line: "from-violet-400/70 to-violet-400/0", text: "text-violet-300", ring: "ring-violet-400/25" },
  fuchsia: { line: "from-fuchsia-400/70 to-fuchsia-400/0", text: "text-fuchsia-300", ring: "ring-fuchsia-400/25" },
  emerald: { line: "from-emerald-400/70 to-emerald-400/0", text: "text-emerald-300", ring: "ring-emerald-400/25" },
  amber: { line: "from-amber-400/70 to-amber-400/0", text: "text-amber-300", ring: "ring-amber-400/25" },
  rose: { line: "from-rose-400/70 to-rose-400/0", text: "text-rose-300", ring: "ring-rose-400/25" },
  sky: { line: "from-sky-400/70 to-sky-400/0", text: "text-sky-300", ring: "ring-sky-400/25" },
  indigo: { line: "from-indigo-400/70 to-indigo-400/0", text: "text-indigo-300", ring: "ring-indigo-400/25" },
};

const FILTERS = ["All", "Enterprise", "AI", "Platform", "Product"] as const;

const ACTION =
  "inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-2.5 py-1.5 font-mono text-[11px] text-white/60 transition hover:border-white/25 hover:bg-white/8 hover:text-white";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const { line, text } = ACCENT[project.accent] ?? ACCENT.cyan;
  const [showDiagram, setShowDiagram] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={project.featured ? "lg:col-span-3" : "lg:col-span-2"}
    >
      <TiltCard intensity={showDiagram ? 0 : project.featured ? 5 : 7} className="group h-full">
        <div className="glass edge-glow relative flex h-full flex-col overflow-hidden rounded-2xl p-7">
          <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${line}`} />

          <div className="tilt-layer flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${text}`}>
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-white/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/65">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-white/65">{project.tagline}</p>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-white/55">
              {project.description}
            </p>

            {/* inline architecture diagram */}
            {project.diagram && (
              <div className="mt-5">
                <button
                  onClick={() => setShowDiagram((v) => !v)}
                  aria-expanded={showDiagram}
                  className="flex w-full items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-left font-mono text-[11px] text-white/55 transition hover:border-white/20 hover:text-white/85"
                >
                  <Icon d="M4 6h6v5H4zM14 6h6v5h-6zM9 17h6v4H9zM7 11v3h10v-3M12 14v3" />
                  Architecture
                  <motion.span
                    animate={{ rotate: showDiagram ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-auto"
                  >
                    <Icon d="M6 9l6 6 6-6" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {showDiagram && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-xl border border-white/8 bg-ink-950/60 p-3">
                        <ScrollableDiagram flow={FLOWS[project.diagram]} title={project.name} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-ink-950/85 px-3 py-3.5 text-center">
                  <div className={`font-display text-lg font-semibold ${text}`}>{m.value}</div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/58">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-white/65 transition-colors group-hover:border-white/14"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* actions */}
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
              {project.caseStudy && (
                <button onClick={() => onOpen(project)} className={ACTION}>
                  <Icon d="M12 6v12M6 12h12" />
                  Deep-dive case study
                </button>
              )}
              {project.links?.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={ACTION}>
                  <Icon d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                  GitHub repo
                </a>
              )}
              {project.links?.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className={ACTION}>
                  <Icon d="M7 17 17 7M9 7h8v8" />
                  Live demo
                </a>
              )}
              {!project.links?.github && !project.links?.demo && (
                <span className="font-mono text-[10.5px] text-white/55">
                  {project.category === "Enterprise" || project.name === "AuditReady HRMS"
                    ? "Client codebase — private"
                    : "Private repository"}
                </span>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */

function CaseStudyModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const accent = project ? (ACCENT[project.accent] ?? ACCENT.cyan) : ACCENT.cyan;

  return (
    <Modal open={!!project} onClose={onClose} label={project ? `${project.name} case study` : ""}>
      {project?.caseStudy && (
        <div className="max-h-[82vh] overflow-y-auto px-7 py-8 sm:px-9 sm:py-10">
          <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${accent.text}`}>
            {project.category} · case study
          </span>
          <h3 className="mt-3 font-display text-3xl font-semibold text-white">{project.name}</h3>
          <p className="mt-1.5 text-sm text-white/65">{project.tagline}</p>

          <p className="mt-6 text-[15px] leading-relaxed text-white/65">
            {project.caseStudy.context}
          </p>

          <div className="mt-8">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/58">
              The problem
            </h4>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              {project.caseStudy.problem}
            </p>
          </div>

          {project.diagram && (
            <div className="mt-8">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/58">
                Architecture
              </h4>
              <div className="mt-3 rounded-xl border border-white/8 bg-ink-950/60 p-4">
                <FlowDiagram flow={FLOWS[project.diagram]} title={project.name} />
              </div>
            </div>
          )}

          <div className="mt-8">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/58">
              Approach
            </h4>
            <ol className="mt-4 space-y-5">
              {project.caseStudy.approach.map((a, i) => (
                <li key={a.title} className="flex gap-4">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5 font-mono text-[11px] ring-1 ${accent.ring} ${accent.text}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold text-white">{a.title}</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-white/55">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {project.demo && (
            <div className="mt-8">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/58">
                Try it
              </h4>
              <p className="mt-2 mb-3 text-[13px] text-white/58">
                A simulation of the real payload shapes — illustrative, not a live service.
              </p>
              <Demo demo={project.demo} />
            </div>
          )}

          <div className="mt-8">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/58">
              Outcome
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.caseStudy.outcome.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-white/65">
                  <svg viewBox="0 0 24 24" className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-1.5 border-t border-white/8 pt-6">
            {project.stack.map((s) => (
              <span key={s} className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-white/65">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-glow-violet/6 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Systems I've shipped"
          description="Production platforms and applied-AI builds — each one measured by what it actually changed, not by how it looked in a demo. Open the architecture on any card, or read the full teardown."
          beat="Where it all became something you can point at."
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

        <motion.div layout className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} onOpen={setActive} />
            ))}
          </AnimatePresence>
        </motion.div>
        <ChapterOutro
          line="Shipping is one half. Knowing why it worked is the other."
          href="#writing"
          cta="Read the teardowns"
        />
      </div>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
