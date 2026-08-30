"use client";

import { useCallback, useEffect, useState } from "react";
import StoryStage from "./StoryStage";
import StoryRail from "./StoryRail";
import { CHAPTERS } from "./chapters";

/**
 * Mounts the persistent 3D stage and the chapter rail, and publishes the active
 * chapter's accent to CSS so the whole page tints as the story progresses —
 * "progressive reveal, each chapter a distinct colour, building intensity".
 */
export default function StoryProvider() {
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
    <>
      <StoryStage onChapterChange={onChapterChange} presence={presence} />
      <StoryRail active={active} />
    </>
  );
}
