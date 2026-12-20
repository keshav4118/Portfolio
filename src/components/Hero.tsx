import { profile, himandi } from "@/data/site";
import { SceneToggle } from "./story/StoryProvider";
import DepthToggle from "./depth/DepthToggle";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* ambient layers */}
      <div className="pointer-events-none absolute inset-0 grid-floor" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-glow-violet/12 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-[-15%] right-[5%] h-[420px] w-[520px] rounded-full bg-glow-cyan/8 blur-[140px]" />

      {/* legibility vignette over the shared story stage */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-ink-950/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950 lg:via-ink-950/75 lg:via-40% lg:to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[12px] fine:text-[11px] tracking-wider text-white/65">
              {profile.availability}
            </span>
          </div>

          <h1 className="mt-7 uppercase font-display text-[13vw] font-bold leading-[0.88] tracking-tight sm:text-7xl lg:text-[5.4rem]">
            {profile.firstName}{" "}
            <span className="text-gradient">{profile.lastName}</span>
          </h1>

          <div className="mt-6 flex min-h-[2.2rem] items-center gap-3">
            <span className="hidden h-px w-8 bg-glow-cyan/60 sm:block" />
            <h2 className="font-mono text-base font-normal text-white/75 sm:text-lg">
              {profile.identity}
            </h2>
          </div>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-base">
            I’m a freelance Python developer. I use Django for online stores and
            business tools, and FastAPI for APIs and test automation. {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={himandi.links.writeup}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-glow-cyan to-glow-violet px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
            >
              <span className="relative z-10">Explore HIM&amp;I</span>
              <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0" />
              <span data-print-hide className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Explore HIM&amp;I
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/14 px-6 py-3 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/6"
            >
              Talk to me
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
            <SceneToggle />
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
            {himandi.metrics.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-semibold text-gradient">
                  {s.value}
                </div>
                <div className="mt-0.5 font-mono text-[11.5px] fine:text-[10.5px] uppercase tracking-wider text-white/58">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div>
            <DepthToggle className="mt-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
