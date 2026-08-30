"use client";

import { useState } from "react";
import { articles, type Article } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import ChapterOutro from "./ui/ChapterOutro";
import Modal from "./ui/Modal";

const ACCENT: Record<string, { text: string; line: string; ring: string }> = {
  cyan: { text: "text-cyan-300", line: "from-cyan-400/70 to-cyan-400/0", ring: "ring-cyan-400/25" },
  violet: { text: "text-violet-300", line: "from-violet-400/70 to-violet-400/0", ring: "ring-violet-400/25" },
  fuchsia: { text: "text-fuchsia-300", line: "from-fuchsia-400/70 to-fuchsia-400/0", ring: "ring-fuchsia-400/25" },
};

function Reader({ article, onClose }: { article: Article | null; onClose: () => void }) {
  const a = article ? (ACCENT[article.accent] ?? ACCENT.cyan) : ACCENT.cyan;

  return (
    <Modal open={!!article} onClose={onClose} label={article?.title ?? ""}>
      {article && (
        <article className="max-h-[82vh] overflow-y-auto px-7 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11.5px] fine:text-[10.5px] uppercase tracking-[0.16em]">
            <span className={a.text}>{article.kicker}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/58">{article.date}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/58">{article.readingTime}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-[2.1rem]">
            {article.title}
          </h3>

          <p className="mt-5 border-l-2 border-white/12 pl-4 text-[15.5px] leading-relaxed text-white/60">
            {article.summary}
          </p>

          <div className="mt-9 space-y-9">
            {article.body.map((section) => (
              <section key={section.heading}>
                <h4 className="font-display text-lg font-semibold text-white">
                  {section.heading}
                </h4>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3 text-[15.5px] leading-[1.75] text-white/60">
                    {p}
                  </p>
                ))}
                {section.code && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#07070f]">
                    <div className="border-b border-white/8 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11.5px] fine:text-[10px] uppercase tracking-wider text-white/55">
                      {section.code.lang}
                    </div>
                    <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] fine:text-[12px] leading-[1.7] text-white/70">
                      <code>{section.code.source}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-1.5 border-t border-white/8 pt-6">
            {article.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[12px] fine:text-[11px] text-white/65"
              >
                {t}
              </span>
            ))}
          </div>
        </article>
      )}
    </Modal>
  );
}

export default function Articles() {
  const [active, setActive] = useState<Article | null>(null);

  return (
    <section id="writing" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute right-[-8%] top-1/4 h-[400px] w-[400px] rounded-full bg-glow-fuchsia/6 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Engineering decisions"
          title="Not what I built. Why I built it that way."
          description="Three problems worth writing down — what I tried first, what the measurements said, and what I removed afterwards."
          beat="Architecture teardowns \u2014 what the measurements said, and what I deleted afterwards."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {articles.map((article, i) => {
            const a = ACCENT[article.accent] ?? ACCENT.cyan;
            return (
              <Reveal key={article.slug} delay={i * 0.08}>
                <button
                  onClick={() => setActive(article)}
                  className="glass edge-glow group relative flex h-full w-full flex-col overflow-hidden rounded-2xl p-6 text-left transition-colors hover:bg-white/[0.045]"
                >
                  <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${a.line}`} />

                  <div className="flex items-center gap-2 font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.16em]">
                    <span className={a.text}>{article.kicker}</span>
                    <span className="text-white/30">·</span>
                    <span className="text-white/55">{article.readingTime}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-white/50">
                    {article.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11.5px] fine:text-[10.5px] text-white/62"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className={`mt-5 inline-flex items-center gap-1.5 font-mono text-[12.5px] fine:text-[11.5px] ${a.text}`}>
                    Read teardown
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
        <ChapterOutro
          line="Now the technology list makes sense \u2014 every tool below was earned on the work above."
          href="#skills"
          cta="See the toolkit"
        />
      </div>

      <Reader article={active} onClose={() => setActive(null)} />
    </section>
  );
}
