"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, type Project } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import Modal from "./ui/Modal";
import CaseStudyBody, { ACCENT } from "./projects/CaseStudyBody";

const more = projects.filter((p) => p.tier === "more");
const labs = projects.filter((p) => p.tier === "lab");

export default function MoreSystems() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="systems"
      className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]"
    >
      <div className="pointer-events-none absolute left-[-8%] top-1/3 h-[380px] w-[380px] rounded-full bg-glow-violet/6 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Independent projects"
          title="Websites and business software"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {more.map((p, i) => {
            const a = ACCENT[p.accent] ?? ACCENT.cyan;
            return (
              <Reveal key={p.name} delay={(i % 2) * 0.05} className={i === more.length - 1 && i % 2 === 0 ? "sm:col-span-2" : undefined}>
                <div id={p.diagram} className="glass edge-glow relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl p-6">
                  <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${a.line}`} />

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                    <span className={`shrink-0 font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.16em] ${a.text}`}>
                      {p.category}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] fine:text-[13px] text-white/58">{p.tagline}</p>
                  {p.status && (
                    <p className="mt-2 font-mono text-[11.5px] fine:text-[10.5px] text-white/58">{p.status}</p>
                  )}

                  {p.metrics.length === 0 ? (
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-white/75">{p.description}</p>
                  ) : (
                    <ul className="mt-4 flex flex-1 flex-wrap gap-x-4 gap-y-1.5">
                      {p.metrics.map((m) => (
                        <li key={m.label} className="text-[14px] fine:text-[13px] text-white/62">
                          <span className={`font-display font-semibold ${a.text}`}>{m.value}</span>{" "}
                          {m.label}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-[11.5px] fine:text-[10.5px] text-white/55"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/8 pt-4 text-[13px] fine:text-[12px]">
                    {p.links?.writeup && (
                      <Link href={p.links.writeup} className="inline-flex min-h-11 items-center text-amber-300 hover:underline">
                        {p.caseStudy ? "Full project page" : "Read the case study"}
                      </Link>
                    )}
                    {p.links?.demo === "/" ? (
                      <Link href="/" className="inline-flex min-h-11 items-center text-white/75 hover:underline">
                        Back to my homepage
                      </Link>
                    ) : p.links?.demo && (
                      <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-white/75 hover:underline">
                        Visit live site ↗
                      </a>
                    )}
                    {p.caseStudy && (
                      <button
                        onClick={() => setActive(p)}
                        className="inline-flex min-h-11 items-center font-medium transition hover:opacity-80 fine:min-h-0"
                        style={{ color: "var(--chapter-text)" }}
                      >
                        {p.diagram === "hrms" ? "Screenshots & case study" :
                          p.diagram === "devsecops" ? "Workflow & case study" : "Read the case study"}
                      </button>
                    )}
                    {p.links?.github && (
                      <a
                        href={p.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-white/58 transition hover:text-white fine:min-h-0"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {labs.length > 0 && (
          <Reveal delay={0.2}>
            <div className="mt-8 rounded-2xl border border-dashed border-white/12 p-6">
              <p className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-white/58">
                Labs · personal builds
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                {labs.map((p) => (
                  <p key={p.name} className="text-[14px] text-white/62">
                    <span className="font-medium text-white/85">{p.name}</span>{" "}
                    <span className="text-white/60">— {p.tagline}.</span>{" "}
                    <span className="font-mono text-[13px] fine:text-[12px] text-white/58">
                      {p.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        <ChapterOutro
          href="#expansion"
          cta="Testing and automation"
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
