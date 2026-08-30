"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile, highlights } from "@/data/site";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

function useTypewriter(words: string[], speed = 70, pause = 1700) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];

    // finished typing — hold, then start deleting
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    // finished deleting — advance to the next word
    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 260);
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () =>
        setText((prev) =>
          deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1),
        ),
      deleting ? speed / 2.2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

const NAME_WORDS = ["KESHAV", "SHARMA"];

/** Cumulative letter count before each word, so the stagger runs continuously
 *  across the whole name without any mutable render-time state. */
const WORD_OFFSETS = NAME_WORDS.reduce<number[]>(
  (acc, word, i) => [...acc, acc[i] + word.length],
  [0],
);

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.25], [0, 130]);
  const opacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* ambient layers */}
      <div className="pointer-events-none absolute inset-0 grid-floor" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-glow-violet/12 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-[-15%] right-[5%] h-[420px] w-[520px] rounded-full bg-glow-cyan/8 blur-[140px]" />

      {/* 3D canvas — offset right on desktop so it never fights the headline */}
      <div className="absolute inset-0 z-0 opacity-35 sm:opacity-60 lg:left-[32%] lg:opacity-100">
        <HeroScene />
      </div>

      {/* legibility vignette over the canvas */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-ink-950/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950 lg:via-ink-950/75 lg:via-40% lg:to-transparent" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5 text-emerald-400">
              <span className="pulse-ring absolute inset-0" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] tracking-wider text-white/65">
              {profile.openTo}
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-[13vw] font-bold leading-[0.88] tracking-tight sm:text-7xl lg:text-[5.4rem]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden className="block">
              {NAME_WORDS.map((word, w) => (
                <span
                  key={word}
                  className="mr-[0.22em] inline-block whitespace-nowrap"
                >
                  {word.split("").map((ch, c) => {
                    const i = WORD_OFFSETS[w] + c;
                    return (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 60, rotateX: -80 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.4 + i * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`inline-block origin-bottom ${
                          w === 0 ? "text-white" : "text-gradient"
                        }`}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="mt-6 flex min-h-[2.2rem] items-center gap-3"
          >
            <span className="hidden h-px w-8 bg-glow-cyan/60 sm:block" />
            <p className="font-mono text-base text-white/75 sm:text-lg">
              {typed}
              <span className="caret ml-0.5 text-glow-cyan">_</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base"
          >
            I build backend systems that hold up under load and scrutiny —
            reconciliation at <strong className="font-semibold text-white/85">10M+
            transactions a day</strong>, ETL pipelines tripled in throughput, and
            AI agent workflows that stay auditable end to end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-glow-cyan to-glow-violet px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              <span className="relative z-10">View my work</span>
              <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0" />
              <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                View my work
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/14 px-6 py-3 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/6"
            >
              Get in touch
            </a>

            <a
              href={profile.resume}
              download
              className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-white/55 transition hover:text-white"
            >
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M12 3v13m0 0 4.5-4.5M12 16l-4.5-4.5M4 19h16" />
              </svg>
              Résumé
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-white/35"
          >
            {highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-glow-cyan/70" />
                {h}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-11 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-glow-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}
