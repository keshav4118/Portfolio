/**
 * A single mutable frame-state object shared between the DOM side (scroll
 * listeners) and the WebGL side (useFrame). Deliberately not React state —
 * these values change every frame and must never trigger a re-render.
 */
export const story = {
  /** 0..1 across the whole document */
  progress: 0,
  /** floating chapter position, e.g. 2.4 = 40% of the way from ch2 to ch3 */
  chapter: 0,
  /** pointer in -1..1, fed by both mouse and touch */
  pointerX: 0,
  pointerY: 0,
  /** set once from the media query; the scene renders a single static frame */
  reduced: false,
  /** paused while the tab is hidden */
  visible: true,
};
