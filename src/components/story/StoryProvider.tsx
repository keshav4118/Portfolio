"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useMotionPreference } from "../ui/useMotionPreference";
import StoryStage from "./StoryStage";
import StoryRail from "./StoryRail";
import { CHAPTERS } from "./chapters";

const Scene = createContext<{ enabled: boolean; toggle: () => void } | null>(null);

export function SceneToggle() {
  const scene = useContext(Scene);
  if (!scene) return null;
  return (
    <button type="button" data-print-hide aria-pressed={scene.enabled}
      onClick={scene.toggle}
      className="min-h-11 rounded-full px-3 text-sm text-white/75 hover:text-white focus-visible:outline-2 focus-visible:outline-glow-cyan">
      {scene.enabled ? "Hide" : "Show"} 3D background
    </button>
  );
}

/**
 * Mounts the persistent 3D stage and the chapter rail, and publishes the active
 * chapter's accent to CSS so the whole page tints as the story progresses —
 * "progressive reveal, each chapter a distinct colour, building intensity".
 */
export default function StoryProvider({ children }: { children: ReactNode }) {
  const reduced = useMotionPreference();
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setSupported(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const [active, setActive] = useState(0);

  const onChapterChange = useCallback((index: number) => setActive(index), []);

  useEffect(() => {
    const chapter = CHAPTERS[active] ?? CHAPTERS[0];
    const root = document.documentElement;
    root.style.setProperty("--chapter", chapter.accent);
    root.style.setProperty("--chapter-rgb", chapter.accentRgb);
    // text uses a lighter sibling so the chapter colour still clears 4.5:1
    root.style.setProperty("--chapter-text", chapter.accentText);
    root.style.setProperty("--chapter-text-rgb", chapter.accentTextRgb);
    root.dataset.chapter = chapter.id;
  }, [active]);

  const presence = CHAPTERS[active]?.presence ?? 1;

  return (
    <Scene.Provider value={supported && !reduced ? { enabled, toggle: () => setEnabled(v => !v) } : null}>
      <StoryStage onChapterChange={onChapterChange} presence={presence} enabled={enabled} />
      <StoryRail active={active} />
      {children}
    </Scene.Provider>
  );
}
