"use client";

import { useRef, useState } from "react";
import { profile } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
import { useHydrated } from "./ui/useHydrated";
import Reveal from "./ui/Reveal";

const CHANNELS = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </>
    ),
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1.1 1A16 16 0 0 1 4 5.1 1 1 0 0 1 5 4Z" />
    ),
  },
  {
    label: "LinkedIn",
    value: "keshav-sharma",
    href: profile.linkedin,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4" />
      </>
    ),
  },
  {
    label: "GitHub",
    value: "keshav4118",
    href: profile.github,
    icon: (
      <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.8 5.8 3.1 5.8 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
  },
];

// The only address in a destination URL is the public recipient. Even an
// encoded draft in an href could appear in history or outbound-link tracking.
const gmailHref = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(profile.email);

export default function Contact() {
  const ready = useHydrated();
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState("");
  const [copying, setCopying] = useState(false);
  const attempt = useRef(0);

  function clearFeedback() {
    attempt.current++;
    setStatus("");
    setManual("");
  }

  async function copy(kind: "draft" | "address") {
    clearFeedback();
    const id = attempt.current;
    const body = message.current?.value.trim() ?? "";
    if (kind === "draft" && !body) {
      message.current?.focus();
      setStatus("Write a project description first.");
      return;
    }
    const signature = [name.current?.value.trim(), email.current?.value.trim()].filter(Boolean).join("\n");
    const text = kind === "address" ? profile.email : [body, signature].filter(Boolean).join("\n\n");
    setCopying(true);
    try {
      await navigator.clipboard.writeText(text);
      if (id === attempt.current) setStatus(kind === "draft"
        ? "Draft copied. Paste it into your email and review it before sending."
        : "Email address copied.");
    } catch {
      if (id === attempt.current) {
        setStatus("Clipboard unavailable. Select and copy the text below.");
        setManual(text);
      }
    } finally {
      setCopying(false);
    }
  }

  const field =
    "mt-1.5 block w-full rounded-xl border border-white/30 bg-white/4 px-4 py-3 text-base font-normal text-white placeholder:text-white/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-cyan";
  const secondary =
    "rounded-xl border border-white/25 px-3 py-3 text-center text-sm font-medium text-white/90 hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow-cyan";

  return (
    <section id="contact" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-glow-cyan/6 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Get in touch"
          description="Tell me about your freelance project, what you need built and when you’d like to launch."
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_1.1fr]">
          {/* channels */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.07} direction="right">
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass edge-glow group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-white/6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors group-hover:ring-glow-cyan/35">
                    <svg
                      className="h-[18px] w-[18px] text-glow-cyan"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {c.icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11.5px] fine:text-[10px] uppercase tracking-[0.18em] text-white/58">
                      {c.label}
                    </span>
                    <span className="block [overflow-wrap:anywhere] text-[15px] text-white/85">
                      {c.value}
                    </span>
                  </span>
                  <svg
                    className="ml-auto h-4 w-4 shrink-0 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-white/60"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Draft stays in the browser. No submit handler or form action. */}
          <Reveal delay={0.12} direction="left">
            <div className="glass-strong relative scroll-mt-24 overflow-hidden rounded-2xl p-5 sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow-violet/50 to-transparent" />

              <h3 className="font-display text-xl font-semibold text-white">
                Write a project enquiry
              </h3>
              <p id="draft-help" className="mt-2 text-sm leading-relaxed text-white/75">
                {ready
                  ? "Copy your draft, then paste it into your email app or Gmail. Nothing is sent from this page."
                  : "Open your email app or Gmail to write directly to me."}
              </p>
              {ready && (
                <div className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-white/90" htmlFor="draft-name">
                      Name <span className="font-normal text-white/65">(optional)</span>
                      <input id="draft-name" ref={name} autoComplete="name" className={field} onInput={clearFeedback} />
                    </label>
                    <label className="block text-sm font-medium text-white/90" htmlFor="draft-email">
                      Reply email <span className="font-normal text-white/65">(optional)</span>
                      <input id="draft-email" ref={email} autoComplete="email" type="email" className={field} onInput={clearFeedback} />
                    </label>
                  </div>
                  <label className="block text-sm font-medium text-white/90" htmlFor="draft-message">
                    Project description
                    <textarea id="draft-message" ref={message} rows={4} required
                      aria-describedby="draft-help draft-warning" className={field}
                      placeholder="What do you need, and when?" onInput={clearFeedback} />
                  </label>
                  <p id="draft-warning" className="text-sm text-white/70">Leave out passwords and customer details.</p>
                  <button type="button" disabled={copying} onClick={() => copy("draft")}
                    className="w-full rounded-xl bg-glow-cyan px-6 py-3.5 text-sm font-semibold text-ink-950 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-glow-cyan">
                    Copy draft
                  </button>
                </div>
              )}
              <p role="status" className="mt-3 text-sm text-glow-cyan empty:mt-0">{status}</p>
              {manual && (
                <textarea readOnly aria-label="Text to copy manually" className={field}
                  rows={4} onFocus={event => event.target.select()} value={manual} />
              )}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a className={secondary} href={`mailto:${profile.email}`}>Open email app</a>
                <a className={secondary} href={gmailHref} target="_blank" rel="noopener noreferrer">Open Gmail ↗</a>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 text-sm">
                <span className="select-all text-white/80 [overflow-wrap:anywhere]">{profile.email}</span>
                {ready && (
                  <button type="button" disabled={copying} className="min-h-11 text-glow-cyan underline underline-offset-4"
                    onClick={() => copy("address")}>Copy email address</button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
