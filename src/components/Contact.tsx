"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/site";
import SectionHeading from "./ui/SectionHeading";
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

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState<"done" | "failed" | null>(null);

  /**
   * `window.location.href = "mailto:…"` fails *silently* when the machine has
   * no registered mail handler — no error, no navigation, nothing opens. That
   * is the default on plenty of corporate laptops, so the button looked dead.
   *
   * These are plain links instead: the browser handles the protocol itself,
   * and the Gmail compose URL is a guaranteed path that needs no mail client
   * at all.
   */
  const subject = encodeURIComponent(
    `Portfolio enquiry from ${form.name.trim() || "someone"}`,
  );
  const body = encodeURIComponent(
    [form.message, "", "—", form.name, form.email].filter(Boolean).join("\n"),
  );
  const mailtoHref = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  const gmailHref =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("done");
    } catch {
      // clipboard can be blocked outright; say so instead of faking success
      setCopied("failed");
    }
    window.setTimeout(() => setCopied(null), 2400);
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white placeholder:text-white/55 outline-none transition focus:border-glow-cyan/50 focus:bg-white/6 focus:ring-2 focus:ring-glow-cyan/12";

  return (
    <section id="contact" className="relative overflow-hidden pt-[clamp(3.5rem,9vh,7rem)] pb-[clamp(2rem,5vh,4rem)]">
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-glow-cyan/6 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Let's build something solid"
          description="Open to backend, applied-AI and technical-lead roles. Gurgaon, India — open to relocation and remote. The fastest route is email."
          beat="Everything back into one place — and an open line."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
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
                    <span className="block truncate text-[15px] text-white/85">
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

          {/* form */}
          <Reveal delay={0.12} direction="left">
            <div className="glass relative overflow-hidden rounded-2xl p-7 sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow-violet/50 to-transparent" />

              <h3 className="font-display text-xl font-semibold text-white">
                Compose a message
              </h3>
              <p className="mt-1.5 text-[14px] fine:text-[13px] text-white/62">
                This opens your own mail client with the message pre-filled — no form
                submission, nothing stored here.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={field}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    type="email"
                    className={field}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <textarea
                  rows={5}
                  className={`${field} resize-none`}
                  placeholder="What are you building?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <div className="mt-6 space-y-3">
                <motion.a
                  href={mailtoHref}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full rounded-xl bg-gradient-to-r from-glow-cyan to-glow-violet px-6 py-3.5 text-center text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.01]"
                >
                  Open email draft
                </motion.a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/12 px-4 py-3 text-center text-sm font-medium text-white/85 transition hover:border-white/28 hover:text-white"
                  >
                    Compose in Gmail
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-xl border border-white/12 px-4 py-3 text-sm font-medium text-white/85 transition hover:border-white/28 hover:text-white"
                  >
                    {copied === "done"
                      ? "Address copied"
                      : copied === "failed"
                        ? "Copy failed — select it below"
                        : "Copy email address"}
                  </button>
                </div>
              </div>

              <p className="mt-4 text-center text-[13px] fine:text-[12px] text-white/58">
                No mail client?{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="underline-offset-2 hover:underline"
                  style={{ color: "var(--chapter-text)" }}
                >
                  {profile.email}
                </a>{" "}
                — select and copy it directly.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
