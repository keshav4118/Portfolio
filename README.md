# Keshav Sharma — Portfolio

- `/examples`: seven explicitly fictional examples. Five local previews use only
  component state. The two standalone demos retain noindex and are not in the sitemap.
- `/agencies`: scoped development support for agencies. `/guides` collects the
  six practical articles in `src/data/guides.ts`. The public checks, sitemap,
  offline worksheet and share images cover 23 canonical pages.
- Run `node tools/business-smoke.mjs http://127.0.0.1:4197` against a local
  production build for phone and desktop interactions. Do not use live enquiries.

- `/`: a short introduction, selected work and direct contact links.
  The projects section compares [Rajat Rathore’s Netlify portfolio](https://rajat-rathore-portfolio.netlify.app/)
  and this portfolio. Desktop and phone choices show static captures (1440×860
  and 390×844) instead of loading external scripts or an embedded copy of this
  site. Refresh the corresponding `public/{rajat,keshav}-{desktop,phone}.jpg`
  captures if either landing page changes.
  The [BancApp](https://bancapp.in/) preview shows the company website. The
  [ReconSyde](https://www.reconsyde.io/) diagram is a still from its public
  homepage. The engineering page shows matching and analysis examples from
  [ReconSyde’s product page](https://www.reconsyde.io/reconcilation.html),
  not screenshots of a signed-in client environment.
  The `#software` section introduces Generic QA Automation Tool, Autonomous AI
  Development Pipeline, AuditReady HRMS and DevSecOps Pipeline. Each uses
  the project's `homepage` copy and links to its matching engineering card
  using the `diagram` key in `src/data/site.ts`. QA uses three screenshots of
  the actual interface with fictional data in `public/qa-*.png`. Their sample
  results are distinct from the project's September 2026 acceptance figures.
  AuditReady uses three screenshots of the actual UI with mocked responses
  and fictional records (`public/hrms-*.png`). Never use real employee data.
  The AI workflow diagrams (`ai-*.svg`) illustrate local routing, same-manager
  ownership checks and a sample HOWTO, not an end-to-end model run. The
  DevSecOps visuals (`release-*.svg`) illustrate fictional builds, not client
  reports. Edit the shared homepage and case-study galleries in
  `src/components/projects/ProjectScreens.tsx` and exercise them with
  `node tools/portfolio-smoke.mjs http://127.0.0.1:4176` against a local build.
- `/work/himandi`: the [HIM&I](https://www.himandi.in/) shop, inventory and payment
  case study. The photo is the store’s public [banner](https://www.himandi.in/hero/hero-banner.jpg),
  served locally to avoid a dependency on the store at page load.
- `/engineering`: the original long-form technical portfolio. Old links using
  `?view=engineer` or `?view=deep` redirect here with their view setting.

**Portfolio:** https://buildwithkeshav.com/

---

## The engineering page

The page follows the **Scroll-Triggered Storytelling** pattern (see *Design provenance*
below): an intro hook, a problem, a journey, a solution, and a climax CTA. Each chapter
owns a section, an accent colour, a camera position and a particle formation, and each one
closes with a mini-CTA that hands off to the next.

| # | Chapter | Section | What the visitor should feel |
|---|---------|---------|------------------------------|
| 00 | The hook | Hero | "This isn't a generic Python developer." |
| 01 | The proof | Impact | "What was his contribution to the team?" |
| 02 | The climb | Experience | "The same company kept promoting him." |
| 03 | The flagship | ReconSyde | "He has actually operated serious systems." |
| 04 | The expansion | QA Platform, Dev Pipeline | "Systems that test systems. Then systems that build them." |
| 05 | Other projects | HIM&I, BancApp, two portfolios, HRMS, TradeSage, DevSecOps | "There is depth behind the three." |
| 06 | Engineering decisions | Teardowns | "He thinks in trade-offs, not frameworks." |
| 07 | The toolkit | Skills | "Now I understand why these are on his résumé." |
| 08 | Verified | Credentials, education | "I can check all of this." |
| 09 | The invitation | Contact | "I know exactly how to reach him." |

The order is the point: impact and progression come **before** the technology
list. A toolkit shown first reads as a catalogue; shown last, every entry has
already been earned by something above it.

Projects are tiered rather than flat — `flagship` gets its own chapter,
`expansion` carries the three-step arc, `more` is a grid of compact cards, and `lab`
(the roadmap tracker) is a single line so a personal build never competes with
production work.

One `<Canvas>` renders all of it. `StoryStage` writes scroll position, floating chapter
index and pointer into a plain mutable object (`storyState.ts`) that the render loop reads
— never React state, so scrolling never triggers a re-render. Only the discrete chapter
index is lifted into React, to drive the rail and the page-wide `--chapter` colour.

Chapters declare a `presence` value: content-dense sections drop the stage to atmosphere
(0.24 behind Projects) while the hero and contact run it at full strength, so body copy
always clears its contrast bar.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, TypeScript) |
| 3D | `three` + `@react-three/fiber` + `@react-three/drei` — one persistent scene |
| Motion | `framer-motion` (reveals, tilt, layout transitions) |
| Smooth scroll | `lenis` (disabled under `prefers-reduced-motion`) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) |
| Diagrams | Declarative SVG flow engine (nodes + edges as data, not hand-drawn SVG) |
| Icons | `simple-icons` brand marks, with monogram fallbacks for unlisted brands |
| SEO | Metadata API, JSON-LD `Person`, dynamic OG image, robots + sitemap |

## Local development

```bash
./start.sh              # install if needed, then dev server with hot reload
./start.sh prod         # production build, then serve it
./start.sh build        # production build only
./start.sh check        # lint + typecheck + build
./start.sh contrast     # WCAG AA audit of text over the live 3D backdrop
./start.sh clean        # remove .next and node_modules
./start.sh deploy       # deploy to Vercel (production)
./start.sh help

PORT=4000 ./start.sh    # pin a port

# With a local server running and Playwright Chromium installed:
node tools/portfolio-smoke.mjs http://localhost:4000
node tools/seo-smoke.mjs http://localhost:4000
node tools/p1-smoke.mjs http://localhost:4000
```

The launcher installs dependencies on first run, reinstalls when
`package-lock.json` has changed, checks the Node version (Next.js 16 needs v20+), and
steps to the next free port if the one it wants is taken. The underlying npm scripts
(`npm run dev` / `build` / `start` / `lint`) all still work directly.

## Editing content

The home introduction is in `src/app/page.tsx`, the shop story in
`src/app/work/himandi/page.tsx`, and the shared header and contact links in
`src/components/Portfolio.tsx`. [`src/data/site.ts`](src/data/site.ts) holds the profile, stats, skill
groups, the 3D tag-sphere word list, experience, projects, case studies, articles,
testimonials, certifications and education. Add a project or a certificate by appending an
object to the relevant array; the sections render from those arrays and the project filters
derive from the `category` field.

### Adding testimonials

`testimonials` ships **empty on purpose** and the section hides itself until it has
entries — nothing is published until a real colleague has actually said it. Paste real
quotes (LinkedIn recommendations are the easiest source) into that array; the optional
`source` field renders a "Verify on LinkedIn" link so a recruiter can check one in a click.

### Adding a project architecture diagram

Diagrams are data. Add a key to `DiagramKey`, set `diagram` on the project, then describe
the flow in [`src/components/diagrams/flows.ts`](src/components/diagrams/flows.ts) as nodes
on a grid plus edges between them:

```ts
nodes: [{ id: "api", label: "FastAPI", sub: "async", col: 1, row: 0, kind: "process" }],
edges: [{ from: "api", to: "db", label: "upsert" }],
```

Node kinds (`source`, `process`, `agent`, `store`, `gate`, `output`) pick the colour.
`FlowDiagram` computes the viewBox, routes the arrows and animates the paths.

### Adding an interactive demo

Add a key to `DemoKey`, set `demo` on the project, and add the payload or script to
[`src/components/demos/demoData.tsx`](src/components/demos/demoData.tsx) — either a
`JsonViewer` tab set or a `Terminal` line script. They are labelled as simulations of the
real payload shapes on the page, because that is what they are.

To swap the résumé, replace `public/Keshav_Sharma_Resume.pdf` (keep the filename, or update
`profile.resume`). Certificate PDFs live in `public/certificates/` and are referenced by the
`file` field on each certification.

## Structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, viewport
│   ├── page.tsx              # section composition + JSON-LD
│   ├── globals.css           # design tokens, glass/tilt/marquee utilities
│   ├── opengraph-image.tsx   # dynamic 1200×630 social card
│   ├── robots.ts / sitemap.ts
├── components/
│   ├── three/
│   │   ├── HeroScene.tsx     # distorted core, orbit rings, satellites, starfield
│   │   └── TechSphere.tsx    # Fibonacci-distributed 3D tag cloud
│   ├── story/
│   │   ├── chapters.ts       # the eight chapters: accent, camera, formation, presence
│   │   ├── formations.ts     # eight particle formations, pure functions of the index
│   │   ├── storyState.ts     # the mutable frame-state bridge (not React state)
│   │   ├── StoryCanvas.tsx   # the single persistent scene + scroll-scrubbed camera rig
│   │   ├── StoryStage.tsx    # scroll → story bridge, legibility scrim
│   │   ├── StoryRail.tsx     # fixed chapter progress indicator
│   │   └── StoryProvider.tsx # mounts the stage, publishes --chapter to CSS
│   ├── diagrams/
│   │   ├── FlowDiagram.tsx   # grid layout + arrow routing from node/edge data
│   │   ├── ScrollableDiagram.tsx  # in-card pan affordance
│   │   └── flows.ts          # the seven architecture diagrams, as data
│   ├── demos/                # Terminal playback + JSON payload viewer
│   ├── ui/                   # Reveal, TiltCard, Counter, Modal, BrandIcon, …
│   └── Nav / Hero / About / Skills / Experience / Testimonials / Projects /
│       Articles / Certifications / Contact / Footer
└── data/site.ts              # ← all content
```

The engineering page ships as static HTML. Its optional 3D scene is dynamically
loaded only when a visitor selects “Show 3D background”.

### 3D notes

The hero's metal core is lit by a `<Environment>` built from `<Lightformer>` planes rather
than a downloaded HDR, so there is no CDN dependency at runtime and the reflections stay on
brand. The tag sphere scales itself to `viewport.width` so labels never clip on phones.

## Deploying to Vercel

**Option A — dashboard**

1. Push this repo to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset is detected as **Next.js**; no environment variables are needed.
4. Deploy.

**Option B — CLI**

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

The production origin is `siteUrl` in `src/data/site.ts`. It supplies metadata,
JSON-LD, robots.txt and the sitemap. Vercel redirects www to the root domain.

## Design provenance

The information architecture came out of
[`ui-ux-pro-max`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT). Its
generator matched this brief to the **Scroll-Triggered Storytelling** pattern, and that
pattern's rules are what the story implements: a progress indicator, a mini-CTA closing
each chapter plus one climax CTA, progressive per-chapter colour, a narrative that reads
without any scroll effects, and simplification on mobile.

Its style and typography suggestions (Brutalism, Caveat/Quicksand, a light monochrome
palette) were **not** adopted — they suit a personal/creative brief, not a dark technical
portfolio, and the existing design system already had a coherent identity.

Three.js rules taken from the same skill and enforced here:

- a scripted, scroll-scrubbed camera rig rather than `OrbitControls` (which would let a
  viewer orbit away mid-reveal);
- continuous scrubbing via per-frame damping, never `onEnter`/`onLeave` snaps;
- a 2,400-particle field, under the skill's 3,000 starting ceiling;
- pointer input handled for touch as well as mouse;
- no section pinning and no parallax on body copy.

The full extracted constraint list, including what was rejected and why, is in the commit
that introduced the story.

## Depth: one page, two readers

The hero offers **Recruiter · 60 seconds** or **Engineer · deep dive**. It is not
two sites — it decides what is *expanded by default*: architecture diagrams, the
full forty-item toolkit, the eight course credentials and the interactive
payload viewers. Everything stays in the DOM either way, so the choice never
costs a crawler or a screen reader anything, and every collapsed thing is still
one click away in recruiter mode.

## Engineering page and enquiries

The headline, identity, project summaries, final metrics, direct email links
and privacy disclosure are available without JavaScript. The optional section
movement never hides content. The decorative scene checks for WebGL 2 first;
its labels use the locally shipped Barlow font (see the accompanying OFL).

With JavaScript, visitors can write a draft and copy it to paste into their
own mail app. Only the public recipient goes into the links. If clipboard
access is unavailable, visitors can select the text and copy it manually.
There is no submission endpoint, draft persistence or analytics in this build.
Before adding analytics separately, reconcile the privacy copy in both footers
and test consent, outgoing requests and cookies with fictional input again.

## Sharing and evidence

The home, engineering and HIM&I pages have file-based social images. Other
pages use short per-page captions in `src/data/share.ts`. The static share
routes generate 1200 × 630 PNGs; the SEO test checks the actual images and
descriptions for all sitemap URLs. Keep each first task clearly separate from
past client work. Do not add employer performance claims without a source,
measurement period, definition and publication permission.

With a local production server, run `node tools/engineering-lab.mjs http://127.0.0.1:4197`
for a cold desktop load and an emulated 390px phone (4× CPU slowdown, 150ms
latency, 1.6Mbps download). It samples initial scripts, fonts, long tasks,
frame gaps and a depth-toggle interaction. These lab samples are not field
Core Web Vitals. BrandIcon uses explicit imports so only needed icons ship.

## Private search review

Open [tools/search-review.html](tools/search-review.html) directly from disk.
This is a blank, offline worksheet outside the website. It does not query
Google or change the public monitoring workflow. Start with the indexed
version in Search Console URL Inspection for each canonical sitemap page;
record the actual check date, starting with DevSecOps. An indexing request is not an indexed result.

Choose the latest **complete** reporting day. Enter clicks and impressions
from Search Console for the displayed periods with consistent brand and
non-brand filters. For service visits use comparable, independently measured
sessions that reached a service page; leave blank if unavailable. Count each
real project with an agreed next step once, never email clicks. Blank means unknown. Save a
private PDF outside the repository if needed; do not commit client details,
figures or exports. Closing the worksheet discards the entries.

## Mobile and touch

Audited at 320×568, 360×740, 390×844, 430×932, a phone in landscape (844×390)
and an iPad mini — not just one narrow viewport.

The breakpoint that matters here is **pointer type, not width**. A tablet in
portrait is wider than a phone in landscape, so `sm:` got both wrong: an iPad
and a landscape phone were being served the dense, mouse-oriented sizing. A
`fine` variant is declared in `globals.css`:

```css
@custom-variant fine (@media (pointer: fine));
```

Type sizes and hit areas are written mobile-first and only *tighten* under
`fine:` — so anything driven by a finger gets 44px targets and a larger type
floor regardless of how wide the screen is.

- 239 text runs under 11.5px → 17, and those 17 are SVG diagram lane labels
  that scale with the viewBox rather than HTML text.
- 75 touch targets under 40px → 24, of which the only one below WCAG 2.5.8's
  24px floor is an email address inline in a sentence, which the criterion
  explicitly exempts.
- The particle field drops from 2,400 points to 800 and the pixel ratio from
  1.75 to 1.25 below 640px — it is atmosphere on a phone, not the subject, and
  a mid-range Android should not be shading 2,400 additive points per frame.
- The legibility scrim goes from 45% to 72% opacity on phones, where the orb
  sits directly behind the hero copy rather than beside it.

Two layout bugs found by measuring rather than eyeballing, both the same root
cause: a grid with no explicit mobile column count gets one *implicit* `auto`
track, which sizes to its widest child — a diagram deliberately wider than the
phone so it can pan. Pinning `grid-cols-1` and `min-w-0` fixed both. An
`overflow-hidden` ancestor meant neither showed up as page scrollWidth, so the
check has to look for elements painted past the viewport edge, after the
reveal animations have played (their initial `translateX` is not overflow).

## Printing / PDF export

`@media print` in [`globals.css`](src/app/globals.css) forces every animated
element to its final state, drops the screen-only chrome (the WebGL stage, its
scrim, the chapter rail, the scroll bar, the depth control), and avoids breaking
a card or a diagram across pages.

## Contrast, and how it is checked

Putting a live particle field behind text is the obvious way to make a portfolio
unreadable, so contrast here is measured rather than eyeballed. A static colour check
cannot do it — what sits behind a line of text is a moving scene composited under a
scrim — so [`tools/contrast-audit.mjs`](tools/contrast-audit.mjs) measures the pixels a
person actually sees:

1. scroll to a section, let the chapter settle;
2. freeze `requestAnimationFrame` so two captures are pixel-comparable;
3. screenshot, then screenshot again with every glyph made transparent;
4. the pixels that changed between the two **are** the glyphs — the strongest-delta
   quarter are glyph cores rather than antialiased edges;
5. contrast = the rendered glyph colour against the backdrop at those same pixels.

```bash
./start.sh contrast     # exits non-zero if anything is below AA
```

It reports 312 text runs across 10 sections × 2 viewports, and writes
`reports/contrast.json`. The current state is **0 below AA**.

The first run of this found 48 failures — and none of them were caused by the 3D. Every
failing backdrop measured at luminance 0.002–0.024, essentially the base ink, so the
per-chapter `presence` work had already done its job. The real cause was ordinary dim
typography: `text-white/25` through `/45` on 10–13px text, where this near-black ground
needs at least 50% white for 4.5:1. Raising that floor fixed 44 of them. The last four
were the chapter beat line — `violet-500` and `fuchsia-500` are too dark for 13px text —
so chapters now carry a lighter `accentText` sibling, published as `--chapter-text`, used
wherever the accent becomes type while `--chapter` keeps the 500-level for borders,
dots and gradients.

## Accessibility

- Reduced motion disables smooth scrolling and section movement.
- The hero uses a fixed name and identity line rather than a typewriter.
- All interactive elements are real `<a>`/`<button>` elements with visible focus states.
- The case-study and article modals trap Tab focus, close on Escape, and restore focus to
  the trigger on close.
- Toolkit tooltips open on focus as well as hover, and tap-toggle on touch devices.
- Every diagram carries an `aria-label` describing what it shows.
- A skip link is the first tab stop.
- Heading levels are sequential — one `h1`, one `h2` per chapter, `h3` below.
- Under `prefers-reduced-motion` the background and its control are omitted.
- The 3D stage is `aria-hidden` and `pointer-events: none`; nothing in the story is
  conveyed by the canvas alone. Each chapter states its beat in text.
- The render loop pauses when the tab is hidden.
