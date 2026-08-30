# Keshav Sharma — Portfolio

A 3D-animated personal portfolio built with Next.js 16 (App Router), React Three Fiber,
Framer Motion, Lenis and Tailwind CSS v4. Content is driven entirely from one file, so
updating the site never means touching a component.

**Live:** _add your Vercel URL here after the first deploy_

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, TypeScript) |
| 3D | `three` + `@react-three/fiber` + `@react-three/drei` |
| Motion | `framer-motion` (reveals, tilt, layout transitions) |
| Smooth scroll | `lenis` (disabled under `prefers-reduced-motion`) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) |
| SEO | Metadata API, JSON-LD `Person`, dynamic OG image, robots + sitemap |

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

## Editing content

**Everything lives in [`src/data/site.ts`](src/data/site.ts)** — profile, stats, skill
groups, the 3D tag-sphere word list, experience, projects, certifications and education.
Add a project or a certificate by appending an object to the relevant array; the sections
render from those arrays and the project filters derive from the `category` field.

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
│   ├── ui/                   # Reveal, TiltCard, Counter, SectionHeading, …
│   └── Nav / Hero / About / Skills / Experience / Projects / Certifications / Contact / Footer
└── data/site.ts              # ← all content
```

Both 3D scenes are `dynamic(..., { ssr: false })`, so nothing WebGL runs during
prerendering and the page still ships as static HTML.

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

After the first deploy, update the canonical URL in three places so OG tags, JSON-LD and the
sitemap point at the real domain:

- `metadataBase` in `src/app/layout.tsx`
- `url` in the JSON-LD block in `src/app/page.tsx`
- `sitemap` in `src/app/robots.ts` and the entry in `src/app/sitemap.ts`

## Accessibility

- Every animation is gated behind `prefers-reduced-motion`; Lenis does not initialise at all.
- The hero name is exposed to screen readers as plain text (`sr-only`) while the animated
  per-letter version is `aria-hidden`.
- All interactive elements are real `<a>`/`<button>` elements with visible focus states.
