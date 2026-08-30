"use client";

import { profile, navLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 py-12">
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
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/35">
              {profile.title} · {profile.subtitle}
              <br />
              {profile.location} — {profile.openTo}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] text-white/40 transition hover:text-white/80"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/6 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-white/25">
            {/* The page is statically prerendered, so this year is baked at build
                time and recomputed on the client — they diverge on 1 January.
                suppressHydrationWarning is the documented fix for exactly this. */}
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            {profile.name}. Built with Next.js, React Three Fiber & Tailwind.
          </p>
          <div className="flex gap-4 font-mono text-[11px] text-white/30">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white/70">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white/70">
              GitHub
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-white/70">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
