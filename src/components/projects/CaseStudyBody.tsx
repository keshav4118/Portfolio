"use client";

import type { Project } from "@/data/site";
import { ProjectGallery } from "./ProjectScreens";
import FlowDiagram from "../diagrams/FlowDiagram";
import { FLOWS } from "../diagrams/flows";
import { Demo } from "../demos/demoData";

export const ACCENT: Record<string, { line: string; text: string; ring: string }> = {
  cyan: { line: "from-cyan-400/70 to-cyan-400/0", text: "text-cyan-300", ring: "ring-cyan-400/25" },
  violet: { line: "from-violet-400/70 to-violet-400/0", text: "text-violet-300", ring: "ring-violet-400/25" },
  fuchsia: { line: "from-fuchsia-400/70 to-fuchsia-400/0", text: "text-fuchsia-300", ring: "ring-fuchsia-400/25" },
  emerald: { line: "from-emerald-400/70 to-emerald-400/0", text: "text-emerald-300", ring: "ring-emerald-400/25" },
  amber: { line: "from-amber-400/70 to-amber-400/0", text: "text-amber-300", ring: "ring-amber-400/25" },
  rose: { line: "from-rose-400/70 to-rose-400/0", text: "text-rose-300", ring: "ring-rose-400/25" },
  sky: { line: "from-sky-400/70 to-sky-400/0", text: "text-sky-300", ring: "ring-sky-400/25" },
  indigo: { line: "from-indigo-400/70 to-indigo-400/0", text: "text-indigo-300", ring: "ring-indigo-400/25" },
};

/** The full teardown, shared by every surface that opens a project. */
export default function CaseStudyBody({ project }: { project: Project }) {
  const accent = ACCENT[project.accent] ?? ACCENT.cyan;
  if (!project.caseStudy) return null;

  return (
    <div className="max-h-[82vh] overflow-y-auto px-7 py-8 sm:px-9 sm:py-10">
      <span className={`font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] ${accent.text}`}>
        {project.category} · case study
      </span>
      <h3 className="mt-3 font-display text-3xl font-semibold text-white">{project.name}</h3>
      <p className="mt-1.5 text-sm text-white/58">{project.tagline}</p>

      <p className="mt-6 text-[15px] leading-relaxed text-white/68">{project.caseStudy.context}</p>

      <div className="mt-8">
        <h4 className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">
          The problem
        </h4>
        <p className="mt-3 text-[15px] leading-relaxed text-white/68">
          {project.caseStudy.problem}
        </p>
      </div>

      {project.diagram && <ProjectGallery id={project.diagram} />}

      {project.diagram && (
        <div className="mt-8">
          <h4 className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">
            Architecture
          </h4>
          <div className="mt-3 rounded-xl border border-white/8 bg-ink-950/60 p-4">
            <FlowDiagram flow={FLOWS[project.diagram]} title={project.name} />
          </div>
        </div>
      )}

      <div className="mt-8">
        <h4 className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">Approach</h4>
        <ol className="mt-4 space-y-5">
          {project.caseStudy.approach.map((a, i) => (
            <li key={a.title} className="flex gap-4">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5 font-mono text-[12px] fine:text-[11px] ring-1 ${accent.ring} ${accent.text}`}
              >
                {i + 1}
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold text-white">{a.title}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-white/62">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {project.demo && (
        <div className="mt-8">
          <h4 className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">Try it</h4>
          <p className="mb-3 mt-2 text-[14px] fine:text-[13px] text-white/55">
            A simulation of the real payload shapes — illustrative, not a live service.
          </p>
          <Demo demo={project.demo} />
        </div>
      )}

      <div className="mt-8">
        <h4 className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/55">Outcome</h4>
        <ul className="mt-3 space-y-2.5">
          {project.caseStudy.outcome.map((o) => (
            <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-white/68">
              <svg
                viewBox="0 0 24 24"
                className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {o}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-1.5 border-t border-white/8 pt-6">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[12px] fine:text-[11px] text-white/58"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
