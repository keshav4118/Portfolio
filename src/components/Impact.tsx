"use client";

import { bancapp, responsibilities } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";

export default function Impact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]"
    >
      <div className="pointer-events-none absolute left-[-10%] top-1/4 h-[380px] w-[380px] rounded-full bg-glow-cyan/8 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Previous employment"
          title="My work at BancApp"
        />

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/6 lg:grid-cols-4">
          {responsibilities.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="h-full bg-ink-950/85 px-5 py-8 transition-colors hover:bg-ink-900 sm:px-7 sm:py-10">
                <h3 className="font-display text-xl font-semibold text-gradient sm:text-2xl">{s.label}</h3>
                <div className="mt-1 text-[13px] fine:text-[12px] leading-snug text-white/55">{s.note}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.26}>
          <p className="mt-12 max-w-2xl text-[17px] leading-relaxed text-white/70">
            I joined BancApp as a junior developer in 2021 and went on to lead six engineers. Our team built ReconSyde to match payments against bank records and help auditors trace each decision.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70">
            {bancapp.description}{" "}
            <a href={bancapp.links.demo} className="underline underline-offset-4">Visit BancApp</a>
          </p>
        </Reveal>

        <ChapterOutro
          href="#experience"
          cta="Work experience"
        />
      </div>
    </section>
  );
}
