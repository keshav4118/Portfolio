"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import Modal from "./ui/Modal";
import ScrollableDiagram from "./diagrams/ScrollableDiagram";
import { FLOWS } from "./diagrams/flows";
import { Demo } from "./demos/demoData";
import { useDepth } from "./depth/DepthContext";
import CaseStudyBody, { ACCENT } from "./projects/CaseStudyBody";

const expansion = projects.filter((p) => p.tier === "expansion");

function ExpansionCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const { deep } = useDepth();
  // depth picks the default; an explicit toggle overrides it
  const [override, setOverride] = useState<boolean | null>(null);
  const open = override ?? deep;
  const a = ACCENT[project.accent] ?? ACCENT.cyan;

  return (
    <Reveal delay={index * 0.1}>
      <article className="glass edge-glow relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${a.line}`} />

        {project.arc && (
          <p className="font-display text-lg leading-snug text-white/85 sm:text-xl">
            {project.arc}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {project.name}
          </h3>
          <span className={`font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.16em] ${a.text}`}>
            {project.category}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-white/58">{project.tagline}</p>

        {project.status && (
          <p className="mt-3 inline-flex rounded-full border border-white/12 bg-white/4 px-3 py-1 font-mono text-[12px] fine:text-[11px] text-white/70">
            {project.status}
          </p>
        )}

        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/62">
          {project.description}
        </p>

        {project.ownership && (
          <div className="mt-5">
            <p className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">
              What I owned
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.ownership.map((o) => (
                <li
                  key={o}
                  className="rounded-md border border-white/10 bg-white/4 px-2 py-0.5 text-[13px] fine:text-[12px] text-white/70"
                >
                  {o}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-ink-950/85 px-3 py-3.5 text-center">
              <div className={`font-display text-lg font-semibold ${a.text}`}>{m.value}</div>
              <div className="mt-0.5 text-[11.5px] fine:text-[10px] uppercase tracking-wider text-white/55">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[12px] fine:text-[11px] text-white/58"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2">
          {project.diagram && (
            <button
              onClick={() => setOverride(!open)}
              aria-expanded={open}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 min-h-11 fine:min-h-0 px-3 py-1.5 font-mono text-[12px] fine:text-[11px] text-white/62 transition hover:border-white/25 hover:text-white"
            >
              Architecture
              <motion.svg
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </motion.svg>
            </button>
          )}
          {project.caseStudy && (
            <button
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 min-h-11 fine:min-h-0 px-3 py-1.5 font-mono text-[12px] fine:text-[11px] text-white/62 transition hover:border-white/25 hover:text-white"
            >
              Deep-dive case study
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {open && project.diagram && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 rounded-xl border border-white/8 bg-ink-950/60 p-3">
                <ScrollableDiagram flow={FLOWS[project.diagram]} title={project.name} />
              </div>
              {project.demo && (
                <div className="mt-4">
                  <Demo demo={project.demo} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

export default function Expansion() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="expansion"
      className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]"
    >
      <div className="pointer-events-none absolute right-[-8%] top-1/4 h-[420px] w-[420px] rounded-full bg-glow-fuchsia/7 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="The expansion"
          title="Systems that test systems — then systems that help build them"
          beat="After scaling backend systems, I applied the same discipline to software delivery."
          description="First QA automation, then agentic development workflows. Same instinct as the reconciliation work: make it measurable, make it auditable, prove it with tests."
        />

        <div className="mt-14 space-y-6">
          {expansion.map((p, i) => (
            <ExpansionCard key={p.name} project={p} index={i} onOpen={setActive} />
          ))}
        </div>

        <ChapterOutro
          line="Those three are the arc. The rest is the work that filled in around it."
          href="#systems"
          cta="More systems"
        />
      </div>

      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        label={active ? `${active.name} case study` : ""}
      >
        {active && <CaseStudyBody project={active} />}
      </Modal>
    </section>
  );
}
