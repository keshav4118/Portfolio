"use client";

import { motion } from "framer-motion";
import { profile, stats, education } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import Counter from "./ui/Counter";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-[-10%] top-1/4 h-[380px] w-[380px] rounded-full bg-glow-violet/8 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Backend engineer, first principles"
          description="I care about systems you can reason about at 3am: explicit contracts, idempotent writes, and a test that proves the claim in the changelog."
          beat="Systems that have to hold up under load and under audit."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-[17px] leading-relaxed text-white/70">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[17px] leading-relaxed text-white/70">
                {profile.summary2}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/6 sm:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="group bg-ink-950/80 px-5 py-7 transition-colors hover:bg-ink-900"
                  >
                    <div className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
                      <Counter to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-2 text-[11px] uppercase leading-snug tracking-wider text-white/62">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal direction="left" delay={0.1}>
              <div className="glass edge-glow rounded-2xl p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow-cyan">
                  Currently
                </h3>
                <p className="mt-4 font-display text-xl font-medium text-white">
                  Team Lead @ BancApp Automation
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/50">
                  Owning solution design, technical planning, code review and
                  release coordination for a 6-engineer Python/Django team
                  building fintech reconciliation products.
                </p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.18}>
              <div className="glass edge-glow rounded-2xl p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow-violet">
                  Education
                </h3>
                <ul className="mt-4 space-y-4">
                  {education.map((e) => (
                    <li key={e.degree}>
                      <p className="text-sm font-medium text-white">{e.degree}</p>
                      <p className="mt-0.5 text-[13px] text-white/65">
                        {e.school} · {e.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.26}>
              <div className="glass edge-glow rounded-2xl p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow-fuchsia">
                  Based in
                </h3>
                <p className="mt-4 text-sm text-white">{profile.location}</p>
                <p className="mt-1 text-[13px] text-white/65">{profile.openTo}</p>
                <div className="mt-5 flex gap-2">
                  {["Gurgaon", "Pune", "Indore", "Remote"].map((c, i) => (
                    <motion.span
                      key={c}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.06 }}
                      className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/50"
                    >
                      {c}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <ChapterOutro
          line="Numbers are easy to write down. The next section is what produced them."
          href="#skills"
          cta="See the toolkit"
        />
      </div>
    </section>
  );
}
