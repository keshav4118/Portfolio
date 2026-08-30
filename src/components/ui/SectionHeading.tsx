"use client";

import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        >
          {index && (
            <span className="font-mono text-xs tracking-[0.24em] text-glow-cyan">
              {index}
            </span>
          )}
          <span className="h-px w-10 bg-gradient-to-r from-glow-cyan to-transparent" />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-white/45">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.14}>
          <p className="mt-4 text-base leading-relaxed text-white/55 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
