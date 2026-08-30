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
    label: "The hook",
    beat: "One engineer, five years, one very large ledger.",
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
    id: "problem",
    section: "about",
    index: "01",
    label: "The problem",
    beat: "Systems that have to hold up under load and under audit.",
    accent: "#38bdf8",
    accentRgb: "56 189 248",
    accentText: "#7dd3fc",
    accentTextRgb: "125 211 252",
    formation: "strain",
    camera: [1.3, 0.45, 5.5],
    distort: 0.52,
    coreScale: 0.78,
    presence: 0.5,
  },
  {
    id: "toolkit",
    section: "skills",
    index: "02",
    label: "The toolkit",
    beat: "The core breaks into the things I actually build with.",
    accent: "#8b5cf6",
    accentRgb: "139 92 246",
    accentText: "#a78bfa",
    accentTextRgb: "167 139 250",
    formation: "constellation",
    camera: [0, 0, 11],
    distort: 0.18,
    coreScale: 0.42,
    presence: 0.62,
  },
  {
    id: "journey",
    section: "experience",
    index: "03",
    label: "The climb",
    beat: "Junior developer to team lead, without changing company.",
    accent: "#818cf8",
    accentRgb: "129 140 248",
    accentText: "#a5b4fc",
    accentTextRgb: "165 180 252",
    formation: "helix",
    camera: [2.3, 0.9, 6.2],
    distort: 0.22,
    coreScale: 0.55,
    presence: 0.42,
  },
  {
    id: "systems",
    section: "projects",
    index: "04",
    label: "The systems",
    beat: "Where it all became something you can point at.",
    accent: "#d946ef",
    accentRgb: "217 70 239",
    accentText: "#e879f9",
    accentTextRgb: "232 121 249",
    formation: "lattice",
    camera: [0, 2.2, 7.4],
    distort: 0.16,
    coreScale: 0.5,
    presence: 0.24,
  },
  {
    id: "lessons",
    section: "writing",
    index: "05",
    label: "The lessons",
    beat: "What the measurements said, and what I deleted afterwards.",
    accent: "#fbbf24",
    accentRgb: "251 191 36",
    accentText: "#fbbf24",
    accentTextRgb: "251 191 36",
    formation: "orbit",
    camera: [-1.9, 0.5, 6.6],
    distort: 0.24,
    coreScale: 0.6,
    presence: 0.3,
  },
  {
    id: "proof",
    section: "certifications",
    index: "06",
    label: "The proof",
    beat: "Nine credentials, every one of them verifiable.",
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
    id: "invite",
    section: "contact",
    index: "07",
    label: "The invitation",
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
