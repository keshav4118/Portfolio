"use client";

import Image from "next/image";
import { projects, reconsydeLinks } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import FlowDiagram from "./diagrams/FlowDiagram";
import ScrollableDiagram from "./diagrams/ScrollableDiagram";
import { FLOWS } from "./diagrams/flows";
import { Demo } from "./demos/demoData";
import { useDepth } from "./depth/DepthContext";

const project = projects.find((p) => p.tier === "flagship")!;

const PROBLEM = [
  "Multi-format files from different institutions",
  "Payments that don’t match a bank record",
  "Failures that must never double-count money",
  "Every decision provable to an auditor months later",
];

const CHANGE = [
  { k: "Chunking", v: "peak memory becomes a function of chunk size, not file size" },
  { k: "Idempotency", v: "a deterministic business key, so replay converges" },
  { k: "Schema validation", v: "an unexpected column fails at the edge, loudly" },
  { k: "Index strategy", v: "BRIN plus selective B-tree for audit history searches" },
];

export default function Flagship() {
  const { deep } = useDepth();

  return (
    <section
      id="flagship"
      className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-glow-cyan/7 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Previous employment · BancApp Automation"
          title="ReconSyde"
          beat="How the team matched payments and traced exceptions."
        />

        {project.status && (
          <Reveal delay={0.05}>
            <p className="mt-5 inline-flex rounded-full border border-white/12 bg-white/4 px-3 py-1 font-mono text-[12px] fine:text-[11px] text-white/70">
              {project.status}
            </p>
          </Reveal>
        )}

        <figure className="mt-10">
          <div className="grid max-w-4xl gap-5 sm:grid-cols-2">
            <Image src="/reconsyde-matching.png" alt="ReconSyde example showing how payments flow into matching and exception review"
              width={1078} height={936} sizes="(max-width: 640px) 92vw, 438px" className="h-auto w-full rounded-xl" />
            <Image src="/reconsyde-analytics.png" alt="ReconSyde chart showing open, partially matched and probable amounts"
              width={1078} height={936} sizes="(max-width: 640px) 92vw, 438px" className="h-auto w-full rounded-xl" />
          </div>
          <figcaption className="mt-4 text-sm text-white/75">
            Transaction matching and reporting examples from the{" "}
            <a className="underline underline-offset-4" href={reconsydeLinks.examples} target="_blank" rel="noopener noreferrer">
              public ReconSyde product page
            </a>.
          </figcaption>
        </figure>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Reveal>
              <h3 className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/55">
                The problem
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PROBLEM.map((line) => (
                  <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-white/68">
                    <span
                      className="mt-[9px] h-1 w-1 shrink-0 rounded-full"
                      style={{ background: "var(--chapter-text)" }}
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>

            {project.ownership && (
              <Reveal delay={0.06}>
                <h3 className="mt-10 font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/55">
                  What I owned
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.ownership.map((o) => (
                    <li
                      key={o}
                      className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1 text-[13.5px] fine:text-[12.5px] text-white/70"
                    >
                      {o}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal delay={0.1}>
              <h3 className="mt-10 font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/55">
                What changed
              </h3>
              <dl className="mt-4 space-y-4">
                {CHANGE.map((c) => (
                  <div key={c.k} className="border-l border-white/12 pl-4">
                    <dt className="text-[14px] font-medium text-white/90">{c.k}</dt>
                    <dd className="mt-0.5 text-[14px] leading-relaxed text-white/58">{c.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.14} direction="left">
            <div className="min-w-0">
              <h3 className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/55">
                The system
              </h3>
              <div className="mt-4 rounded-2xl border border-white/8 bg-ink-950/60 p-4">
                {deep ? (
                  <FlowDiagram flow={FLOWS.reconsyde} title="ReconSyde" />
                ) : (
                  <ScrollableDiagram flow={FLOWS.reconsyde} title="ReconSyde" />
                )}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
                {project.metrics.map((m) => (
                  <div key={m.label} className="bg-ink-950/85 px-3 py-4 text-center">
                    <div
                      className="font-display text-xl font-semibold"
                      style={{ color: "var(--chapter-text)" }}
                    >
                      {m.value}
                    </div>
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
            </div>
          </Reveal>
        </div>

        {/* the interactive payload only unfolds for the engineering reader */}
        {deep && project.demo && (
          <Reveal delay={0.1}>
            <div className="mt-12">
              <h3 className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/55">
                The payload, stage by stage
              </h3>
              <p className="mb-3 mt-2 text-[14px] fine:text-[13px] text-white/55">
                A simulation of the real payload shapes — illustrative, not a live service.
              </p>
              <Demo demo={project.demo} />
            </div>
          </Reveal>
        )}

        <ChapterOutro
          href="#writing"
          cta="Engineering notes"
        />
      </div>
    </section>
  );
}
