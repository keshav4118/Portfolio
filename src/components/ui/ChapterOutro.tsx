"use client";

import Reveal from "./Reveal";

/**
 * The mini-CTA that closes each chapter. The Scroll-Triggered Storytelling
 * pattern asks for one at the end of every chapter plus a single climax CTA at
 * the end — this is the mini.
 */
export default function ChapterOutro({
  href,
  cta,
}: {
  href: string;
  cta: string;
}) {
  return (
    <Reveal delay={0.05}>
      <div className="mt-8 border-t border-white/8 pt-6">
        <a
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full border min-h-11 fine:min-h-0 px-4 py-2 font-mono text-[13px] fine:text-[12px] transition-colors"
          style={{
            borderColor: "rgb(var(--chapter-rgb) / 0.32)",
            color: "var(--chapter-text)",
          }}
        >
          {cta}
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14m-6-6 6 6 6-6" />
          </svg>
        </a>
      </div>
    </Reveal>
  );
}
