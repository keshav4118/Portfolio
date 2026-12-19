/* -------------------------------------------------------------------------- */
/*  The story. Each chapter owns a section, an accent colour, a camera         */
/*  position and a particle formation. Scroll moves between them.              */
/* -------------------------------------------------------------------------- */

export type FormationKey =
  | "core"
  | "strain"
  | "constellation"
  | "helix"
  | "lattice"
  | "orbit"
  | "crystal"
  | "converge";

export type Chapter = {
  id: string;
  /** the DOM section this chapter is anchored to */
  section: string;
  index: string;
  label: string;
  /** the narrative beat, shown in the rail tooltip and the section eyebrow */
  beat: string;
  accent: string;
  accentRgb: string;
  /** lighter sibling used for text — the 500-level accents miss 4.5:1 at 13px */
  accentText: string;
  accentTextRgb: string;
  formation: FormationKey;
  camera: [number, number, number];
  /** how tightly the core holds together in this chapter */
  distort: number;
  coreScale: number;
  /**
   * How present the stage is behind this chapter. Content-dense chapters drop
   * the 3D to atmosphere so body copy always clears the 4.5:1 contrast bar.
   */
  presence: number;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "hook",
    section: "home",
    index: "00",
    label: "Introduction",
    beat: "From mobile checkout to order fulfilment at HIM&I.",
    accent: "#22d3ee",
    accentRgb: "34 211 238",
    accentText: "#22d3ee",
    accentTextRgb: "34 211 238",
    formation: "core",
    camera: [0, 0, 6.2],
    distort: 0.34,
    coreScale: 0.92,
    presence: 1,
  },
  {
    id: "systems",
    section: "systems",
    index: "01",
    label: "Independent projects",
    beat: "Websites, stores and business tools.",
    accent: "#a78bfa",
    accentRgb: "167 139 250",
    accentText: "#c4b5fd",
    accentTextRgb: "196 181 253",
    formation: "orbit",
    camera: [-1.6, 0.5, 6.6],
    distort: 0.2,
    coreScale: 0.55,
    presence: 0.28,
  },
  {
    id: "expansion",
    section: "expansion",
    index: "02",
    label: "Developer tools",
    beat: "Systems that test systems. Then systems that build systems.",
    accent: "#d946ef",
    accentRgb: "217 70 239",
    accentText: "#e879f9",
    accentTextRgb: "232 121 249",
    formation: "constellation",
    camera: [0, 0, 9.6],
    distort: 0.18,
    coreScale: 0.42,
    presence: 0.5,
  },
  {
    id: "proof",
    section: "impact",
    index: "03",
    label: "Previous employment",
    beat: "The numbers first — the rest of the page is where they came from.",
    accent: "#38bdf8",
    accentRgb: "56 189 248",
    accentText: "#7dd3fc",
    accentTextRgb: "125 211 252",
    formation: "strain",
    camera: [1.3, 0.45, 5.5],
    distort: 0.5,
    coreScale: 0.8,
    presence: 0.6,
  },
  {
    id: "climb",
    section: "experience",
    index: "04",
    label: "Experience",
    beat: "From junior developer to team lead.",
    accent: "#818cf8",
    accentRgb: "129 140 248",
    accentText: "#a5b4fc",
    accentTextRgb: "165 180 252",
    formation: "helix",
    camera: [2.3, 0.9, 6.2],
    distort: 0.22,
    coreScale: 0.55,
    presence: 0.45,
  },
  {
    id: "flagship",
    section: "flagship",
    index: "05",
    label: "Previous employment · Case study",
    beat: "Ten million transactions a day, every one of them traceable.",
    accent: "#22d3ee",
    accentRgb: "34 211 238",
    accentText: "#67e8f9",
    accentTextRgb: "103 232 249",
    formation: "lattice",
    camera: [0, 1.6, 6.8],
    distort: 0.16,
    coreScale: 0.62,
    presence: 0.5,
  },
  {
    id: "decisions",
    section: "writing",
    index: "06",
    label: "Engineering decisions",
    beat: "Not what I built. Why I built it that way.",
    accent: "#fbbf24",
    accentRgb: "251 191 36",
    accentText: "#fbbf24",
    accentTextRgb: "251 191 36",
    formation: "crystal",
    camera: [0, 0, 6.0],
    distort: 0.24,
    coreScale: 0.6,
    presence: 0.3,
  },
  {
    id: "toolkit",
    section: "skills",
    index: "07",
    label: "The toolkit",
    beat: "Earned through the systems above, not collected.",
    accent: "#8b5cf6",
    accentRgb: "139 92 246",
    accentText: "#a78bfa",
    accentTextRgb: "167 139 250",
    formation: "constellation",
    camera: [0, 0, 11],
    distort: 0.18,
    coreScale: 0.42,
    presence: 0.6,
  },
  {
    id: "verified",
    section: "certifications",
    index: "08",
    label: "Verified",
    beat: "Credentials, education, and links you can check.",
    accent: "#34d399",
    accentRgb: "52 211 153",
    accentText: "#34d399",
    accentTextRgb: "52 211 153",
    formation: "crystal",
    camera: [0, 0, 5.8],
    distort: 0.12,
    coreScale: 0.72,
    presence: 0.26,
  },
  {
    id: "invitation",
    section: "contact",
    index: "09",
    label: "Contact",
    beat: "Everything back into one place — and an open line.",
    accent: "#22d3ee",
    accentRgb: "34 211 238",
    accentText: "#22d3ee",
    accentTextRgb: "34 211 238",
    formation: "converge",
    camera: [0, 0, 4.6],
    distort: 0.4,
    coreScale: 1.0,
    presence: 0.7,
  },
];

export const chapterBySection = new Map(CHAPTERS.map((c) => [c.section, c]));
