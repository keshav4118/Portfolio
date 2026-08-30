"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute right-[-8%] top-1/3 h-[420px] w-[420px] rounded-full bg-glow-cyan/6 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Five years. One company. Three levels."
          description="Junior Developer to Team Lead at BancApp Automation — growing with the reconciliation product rather than around it."
          beat="Five years. One company. Three levels."
        />

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-12">
          {/* rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-white/8 sm:left-[15px]" />
          <motion.div
            style={{ height }}
            className="absolute left-[7px] top-2 w-px bg-gradient-to-b from-glow-cyan via-glow-violet to-glow-fuchsia sm:left-[15px]"
          />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <Reveal key={job.role + job.period} delay={i * 0.08} amount={0.15}>
                <article className="group relative">
                  {/* node */}
                  <span
                    className={`absolute -left-8 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 sm:-left-12 ${
                      job.current
                        ? "border-glow-cyan bg-ink-950"
                        : "border-white/20 bg-ink-950"
                    }`}
                  >
                    {job.current && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-glow-cyan" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {job.role}
                    </h3>
                    {job.current && (
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11.5px] fine:text-[10px] uppercase tracking-wider text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm text-white/50">
                    <span className="text-white/75">{job.company}</span>
                    <span className="mx-2 text-white/30">·</span>
                    {job.location}
                    <span className="mx-2 text-white/30">·</span>
                    <span className="font-mono text-[14px] fine:text-[13px]">{job.period}</span>
                  </p>

                  <ul className="mt-5 max-w-3xl space-y-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/60">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-glow-violet/70" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[12px] fine:text-[11px] text-white/65"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <ChapterOutro
          line="Three levels are the résumé. One system is the evidence."
          href="#flagship"
          cta="See the flagship"
        />
      </div>
    </section>
  );
}
