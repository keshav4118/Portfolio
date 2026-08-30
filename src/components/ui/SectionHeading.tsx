"use client";

import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  beat,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** the chapter's narrative beat — one line, sets up what follows */
  beat?: string;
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
            <span
              className="font-mono text-xs tracking-[0.24em]"
              style={{ color: "var(--chapter-text)" }}
            >
              {index}
            </span>
          )}
          <span
            className="h-px w-10"
            style={{
              background:
                "linear-gradient(to right, var(--chapter), transparent)",
            }}
          />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-white/65">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
      </Reveal>

      {beat && (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 font-mono text-[13.5px] fine:text-[12.5px] tracking-wide ${
              centered ? "" : "border-l-2 pl-4"
            }`}
            style={{
              color: "var(--chapter-text)",
              borderColor: "rgb(var(--chapter-rgb) / 0.35)",
            }}
          >
            {beat}
          </p>
        </Reveal>
      )}

      {description && (
        <Reveal delay={0.18}>
          <p className="mt-4 text-base leading-relaxed text-white/55 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
