"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { certifications, alsoCompleted, education, profile } from "@/data/site";
import { useDepth } from "./depth/DepthContext";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";

function IbmMark() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-400/5 ring-1 ring-blue-400/25">
      <span className="font-display text-[12px] fine:text-[11px] font-bold tracking-tight text-blue-300">
        IBM
      </span>
    </div>
  );
}

export default function Certifications() {
  const [featured, ...rest] = certifications;
  const { deep } = useDepth();
  // Work should occupy more of the page than credentials at five years in —
  // so the eight course certificates collapse behind the professional one.
  const [override, setOverride] = useState<boolean | null>(null);
  const open = override ?? deep;

  return (
    <section id="certifications" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-[-6%] bottom-1/4 h-[380px] w-[380px] rounded-full bg-glow-fuchsia/6 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Credentials"
          title="Verified, not claimed"
          description="Nine IBM certificates completed on Coursera in 2026, capped by the RAG and Agentic AI Professional Certificate. Every credential below links to its verification page."
          beat="Credentials, education, and links you can check."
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
                    <p className="font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.2em] text-glow-cyan">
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
                    className="rounded-full bg-white/8 min-h-11 fine:min-h-0 px-4 py-2 text-[14px] fine:text-[13px] font-medium text-white ring-1 ring-white/12 transition hover:bg-white/14"
                  >
                    Verify credential
                  </a>
                  <a
                    href={featured.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/12 min-h-11 fine:min-h-0 px-4 py-2 text-[14px] fine:text-[13px] font-medium text-white/70 transition hover:border-white/25 hover:text-white"
                  >
                    View certificate
                  </a>
                  <span className="font-mono text-[12px] fine:text-[11px] text-white/55">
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
                    <div className="text-[11.5px] fine:text-[10px] uppercase tracking-wider text-white/58">
                      {s.l}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <button
            onClick={() => setOverride(!open)}
            aria-expanded={open}
            className="mt-4 inline-flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-left transition hover:border-white/22"
          >
            <span className="text-[14px] text-white/80">
              <span className="font-medium text-white">+ 8 verified IBM AI credentials</span>
              <span className="ml-2 font-mono text-[12.5px] fine:text-[11.5px] text-white/50">
                the courses behind the certificate
              </span>
            </span>
            <motion.svg
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-white/58"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </button>
        </Reveal>

        {/* Always mounted, height-animated rather than conditionally rendered:
            an unmounted accordion means eight verifiable credential links that
            no crawler and no link checker can see. `inert` keeps keyboard focus
            out while it is closed. */}
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
          inert={!open}
        >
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
                  <h3 className="text-[14px] fine:text-[13px] font-medium leading-snug text-white/90">
                    {c.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11.5px] fine:text-[10px] text-white/55">
                    {c.date} · {c.credentialId}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5 text-[12px] fine:text-[11px]">
                    <a
                      href={`https://coursera.org/verify/${c.credentialId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center font-medium text-glow-cyan/80 transition hover:text-glow-cyan fine:min-h-0"
                    >
                      Verify
                    </a>
                    <span className="text-white/25">·</span>
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center px-1.5 fine:min-h-0 text-white/62 transition hover:text-white/80"
                    >
                      PDF
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        </motion.div>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] fine:text-[13px] text-white/58">
            <span className="font-mono text-[12px] fine:text-[11px] uppercase tracking-wider text-white/55">
              Also completed
            </span>
            {alsoCompleted.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/8 px-3 py-1 text-[13px] fine:text-[12px]"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 grid gap-4 border-t border-white/8 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/45">
                Education
              </h3>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="text-sm font-medium text-white/90">{e.degree}</p>
                    <p className="mt-0.5 text-[14px] fine:text-[13px] text-white/55">
                      {e.school} · {e.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[12px] fine:text-[11px] uppercase tracking-[0.2em] text-white/45">
                Also on
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-white/80 transition hover:text-white fine:min-h-0"
                  >
                    GitHub · keshav4118 ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-white/80 transition hover:text-white fine:min-h-0"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resume}
                    download
                    className="inline-flex min-h-11 items-center text-white/80 transition hover:text-white fine:min-h-0"
                  >
                    Résumé (PDF) ↓
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <ChapterOutro
          line="That is the whole arc — impact, climb, flagship, expansion, decisions, proof."
          href="#contact"
          cta="Start a conversation"
        />
      </div>
    </section>
  );
}
