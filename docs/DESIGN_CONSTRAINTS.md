# ui-ux-pro-max output applied to this build

Pattern matched: **Scroll-Triggered Storytelling**
  Section order : Intro hook > Ch1 problem > Ch2 journey > Ch3 solution > Climax CTA
  CTA placement : mini CTA at the end of each chapter + one final climax CTA
  Colour        : progressive reveal, distinct colour per chapter, building intensity
  Required      : progress indicator; narrative readable without scroll effects;
                  complete DOM reading order; simplify on mobile;
                  disable parallax + scroll-scrub under reduced motion and render
                  each chapter in its final readable state; pause when offscreen.

Rejected from the generator (wrong for a dark technical portfolio):
  Style "Brutalism", typography Caveat/Quicksand, light monochrome palette.
  Keeping the existing dark cinematic system; adopting the pattern + rules only.

three.js stack rules:
  - Scroll-driven camera RIG, never OrbitControls, for a scripted reveal. [High]
  - Scrub the camera continuously (scrub:1 feel), never onEnter/onLeave snaps. [High]
  - Timeline for >2 sequential steps, not boolean state machines. [High]
  - Particle ceiling: start at 3000, profile on real mobile. [High]
  - Dispose geometry + material + textures on removal. [Critical]
  - Handle touch as well as mouse. [Medium]

Motion rules:
  - Don't pin more than 1-2 sections per page.
  - Parallax delta 5-15 yPercent; never parallax body copy.
  - will-change only while scrolling.
  - Scroll reveal 300-400ms, power1.out.

UX rules:
  - prefers-reduced-motion honoured; progress + current-section indicated;
    sequential heading levels; skip-to-content link on nav-heavy pages.
