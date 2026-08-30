"use client";

import { motion } from "framer-motion";
import { certifications, alsoCompleted } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";

function IbmMark() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-400/5 ring-1 ring-blue-400/25">
      <span className="font-display text-[11px] font-bold tracking-tight text-blue-300">
        IBM
      </span>
    </div>
  );
}

export default function Certifications() {
  const [featured, ...rest] = certifications;

  return (
    <section id="certifications" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-[-6%] bottom-1/4 h-[380px] w-[380px] rounded-full bg-glow-fuchsia/6 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Verified, not claimed"
          description="Nine IBM certificates completed on Coursera in 2026, capped by the RAG and Agentic AI Professional Certificate. Every credential below links to its verification page."
          beat="Nine credentials, every one of them verifiable."
        />

        {/* featured professional certificate */}
        <Reveal delay={0.08}>
          <div className="glass edge-glow relative mt-14 overflow-hidden rounded-2xl p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-glow-cyan/70 via-glow-violet/50 to-transparent" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <IbmMark />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-glow-cyan">
                      Professional Certificate
                    </p>
                    <p className="text-xs text-white/62">
                      {featured.issuer} · {featured.date}
                    </p>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">
                  An eight-course specialization covering retrieval-augmented
                  generation, vector databases and retrievers, multimodal GenAI,
                  and agentic AI with LangChain, LangGraph, CrewAI, AutoGen and
                  BeeAI.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://coursera.org/verify/professional-cert/${featured.credentialId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white/8 px-4 py-2 text-[13px] font-medium text-white ring-1 ring-white/12 transition hover:bg-white/14"
                  >
                    Verify credential
                  </a>
                  <a
                    href={featured.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/12 px-4 py-2 text-[13px] font-medium text-white/70 transition hover:border-white/25 hover:text-white"
                  >
                    View certificate
                  </a>
                  <span className="font-mono text-[11px] text-white/55">
                    ID {featured.credentialId}
                  </span>
                </div>
              </div>

              <div className="grid shrink-0 grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
                {[
                  { v: "8", l: "courses" },
                  { v: "9", l: "certificates" },
                  { v: "2026", l: "completed" },
                ].map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="rounded-xl border border-white/8 bg-white/4 px-5 py-3 text-center lg:min-w-[130px]"
                  >
                    <div className="font-display text-2xl font-semibold text-gradient">
                      {s.v}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white/58">
                      {s.l}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* remaining eight — compact 4x2 grid */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((c, i) => (
            <Reveal key={c.credentialId} delay={i * 0.04}>
              <div className="glass edge-glow group relative flex h-full items-start gap-3 rounded-xl px-3.5 py-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-blue-500/20 to-blue-400/5 ring-1 ring-blue-400/25">
                  <span className="font-display text-[8px] font-bold tracking-tight text-blue-300">
                    IBM
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[13px] font-medium leading-snug text-white/90">
                    {c.title}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] text-white/55">
                    {c.date} · {c.credentialId}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5 text-[11px]">
                    <a
                      href={`https://coursera.org/verify/${c.credentialId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-glow-cyan/80 transition hover:text-glow-cyan"
                    >
                      Verify
                    </a>
                    <span className="text-white/25">·</span>
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/62 transition hover:text-white/80"
                    >
                      PDF
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-white/58">
            <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">
              Also completed
            </span>
            {alsoCompleted.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/8 px-3 py-1 text-[12px]"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
        <ChapterOutro
          line="That is the whole story — problem, tools, climb, systems, lessons, proof."
          href="#contact"
          cta="Start a conversation"
        />
      </div>
    </section>
  );
}
