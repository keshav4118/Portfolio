"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import { CHAPTERS } from "./chapters";
import { story } from "./storyState";

const StoryCanvas = dynamic(() => import("./StoryCanvas"), { ssr: false });

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const motionSnapshot = () => window.matchMedia(MOTION_QUERY).matches;

/** Never fires — used only to flip a server snapshot of false to true on hydration. */
const subscribeNever = () => () => {};

/**
 * Owns the scroll → story bridge. Writes per-frame values into the shared
 * `story` object (never React state) and lifts only the discrete chapter index
 * into React, so the rail and the page tint can re-render without touching the
 * render loop.
 */
export default function StoryStage({
  onChapterChange,
  presence,
}: {
  onChapterChange?: (index: number) => void;
  presence: number;
}) {
  // SSR-safe, and settled before the canvas mounts so `frameloop` is correct on
  // the very first render rather than one tick late
  const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, () => false);
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  useEffect(() => {
    story.reduced = reduced;
  }, [reduced]);

  useEffect(() => {

    // pause the loop while the tab is hidden
    const onVisibility = () => {
      story.visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let raf = 0;
    let lastChapter = -1;

    const sections = () =>
      CHAPTERS.map((c) => document.getElementById(c.section)).filter(
        Boolean,
      ) as HTMLElement[];

    let anchors = sections();
    const remeasure = () => {
      anchors = sections();
    };
    window.addEventListener("resize", remeasure);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!story.visible) return;

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      story.progress = max > 0 ? window.scrollY / max : 0;

      // floating chapter position: where the viewport centre sits relative to
      // each anchored section, so the 3D beat always matches the section you
      // are actually reading
      const focus = window.scrollY + window.innerHeight * 0.45;
      let chapter = 0;
      for (let i = 0; i < anchors.length; i++) {
        const el = anchors[i];
        const top = el.offsetTop;
        const height = el.offsetHeight || 1;
        if (focus >= top) {
          const within = Math.min((focus - top) / height, 1);
          chapter = i + within;
        }
      }
      story.chapter = Math.min(chapter, CHAPTERS.length - 1);

      const nearest = Math.round(story.chapter);
      if (nearest !== lastChapter) {
        lastChapter = nearest;
        onChapterChange?.(nearest);
      }
    };
    raf = requestAnimationFrame(tick);

    const onPointer = (x: number, y: number) => {
      story.pointerX = (x / window.innerWidth) * 2 - 1;
      story.pointerY = -((y / window.innerHeight) * 2 - 1);
    };
    const onMouse = (e: MouseEvent) => onPointer(e.clientX, e.clientY);
    // ui-ux-pro-max threejs rule: handle touch, not just mouse
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) onPointer(t.clientX, t.clientY);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
      cancelAnimationFrame(raf);
    };
  }, [onChapterChange]);

  return (
    <>
      <div
        aria-hidden
        data-print-hide
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-out lg:left-[34%]"
        style={{ opacity: presence }}
      >
        {mounted && <StoryCanvas reduced={reduced} />}
      </div>

      {/* legibility scrim — the stage lives behind this, never in front of copy */}
      <div
        aria-hidden
        data-print-hide
        className="pointer-events-none fixed inset-0 z-[1] bg-ink-950/72 sm:bg-ink-950/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950 lg:via-ink-950/80 lg:via-42% lg:to-ink-950/25"
      />
    </>
  );
}
