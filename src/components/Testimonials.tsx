"use client";

import { testimonials } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

/**
 * Renders nothing until `testimonials` in src/data/site.ts has real entries.
 * Quotes attributed to real colleagues should only ever be their own words.
 */
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-[-6%] top-1/3 h-[360px] w-[360px] rounded-full bg-glow-cyan/6 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Peer feedback"
          title="What the team says"
          description="Working with a 6-engineer team means the useful signal comes from the people who reviewed my code and shipped alongside it."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="glass edge-glow relative flex h-full flex-col rounded-2xl p-6">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-glow-violet/50"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M9.7 6C6.6 7.5 4.9 10 4.9 13.2c0 2.8 1.6 4.8 4 4.8 2 0 3.5-1.5 3.5-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.7 0-.9.1.4-1.6 1.9-3 3.7-3.9L9.7 6Zm8.4 0c-3.1 1.5-4.8 4-4.8 7.2 0 2.8 1.6 4.8 4 4.8 2 0 3.5-1.5 3.5-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.7 0-.9.1.4-1.6 1.9-3 3.7-3.9L18.1 6Z" />
                </svg>

                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-white/70">
                  {t.quote}
                </blockquote>

                <figcaption className="mt-6 border-t border-white/8 pt-4">
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="mt-0.5 text-[14px] fine:text-[13px] text-white/65">
                    {t.role} · {t.company}
                  </p>
                  {t.source && (
                    <a
                      href={t.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-[12px] fine:text-[11px] text-glow-cyan/80 transition hover:text-glow-cyan"
                    >
                      Verify on LinkedIn
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
