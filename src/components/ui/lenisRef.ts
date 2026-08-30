import type Lenis from "lenis";

/**
 * The live Lenis instance, shared so overlays can pause it.
 *
 * Lenis listens for wheel/touch on the window and drives the page itself, so
 * `body { overflow: hidden }` does not stop it — a modal has to tell it to
 * stand down or the wheel scrolls the page underneath instead of the dialog.
 */
export const lenisRef: { current: Lenis | null } = { current: null };
