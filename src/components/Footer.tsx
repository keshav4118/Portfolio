"use client";

import Link from "next/link";
import { profile, navLinks } from "@/data/site";
import PrivacyNote from "./PrivacyNote";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 py-12 text-white/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-glow-cyan to-glow-violet font-display text-sm font-bold text-ink-950">
                KS
              </span>
              <span className="font-display text-sm font-medium text-white/80">
                {profile.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-[14px] fine:text-[13px] leading-relaxed text-white/58">
              {profile.identity}
              <br />
              {profile.availability}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/services" className="inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white">Services</Link>
            <Link href="/faq" className="inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white">Project FAQs</Link>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center text-[14px] text-white/62 transition hover:text-white/80 fine:min-h-0 fine:text-[13px]"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <PrivacyNote />
        <div className="mt-10 flex flex-col gap-3 border-t border-white/6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] fine:text-[11px] text-white/55">
            {/* The page is statically prerendered, so this year is baked at build
                time and recomputed on the client — they diverge on 1 January.
                suppressHydrationWarning is the documented fix for exactly this. */}
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            {profile.name}. Built with Next.js, React Three Fiber & Tailwind.
          </p>
          <div className="flex gap-4 font-mono text-[12px] fine:text-[11px] text-white/55">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white/70 fine:min-h-0">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white/70 fine:min-h-0">
              GitHub
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center hover:text-white/70 fine:min-h-0">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
