"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { MotionConfig } from "framer-motion";
import { useMotionPreference } from "../ui/useMotionPreference";

export type Depth = "brief" | "deep";

/**
 * One page, two readers.
 *
 * A recruiter wants impact, progression, three systems and a way to make
 * contact — sixty seconds. An engineering manager wants the architecture, the
 * trade-offs and the measurements. Depth only decides what is *expanded by
 * default*; everything stays in the DOM either way, so this never costs a
 * crawler or a screen reader anything, and nothing is unreachable in either
 * mode.
 *
 * Recruiter summary is the default — nobody should have to pick a mode before
 * they understand the page. `?view=engineer` opens straight into the deep
 * version, so a link to it can be shared.
 */
const DepthCtx = createContext<{
  depth: Depth;
  setDepth: (d: Depth) => void;
  deep: boolean;
}>({ depth: "brief", setDepth: () => {}, deep: false });

/** Never fires — flips a server snapshot of "brief" to the URL's answer on hydration. */
const subscribeNever = () => () => {};

function depthFromUrl(): Depth {
  const view = new URLSearchParams(window.location.search).get("view");
  return view === "engineer" || view === "deep" ? "deep" : "brief";
}

export function DepthProvider({ children }: { children: ReactNode }) {
  const reduced = useMotionPreference();
  const fromUrl = useSyncExternalStore(
    subscribeNever,
    depthFromUrl,
    () => "brief" as Depth,
  );
  const [override, setOverride] = useState<Depth | null>(null);
  const depth = override ?? fromUrl;

  // The URL is written only on an explicit choice. Doing it in an effect
  // stripped ?view=engineer on the first commit — before the post-hydration
  // read of the very parameter it was deleting.
  const setDepth = useCallback((d: Depth) => {
    setOverride(d);
    const url = new URL(window.location.href);
    if (d === "deep") url.searchParams.set("view", "engineer");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url);
  }, []);

  // mirror to the DOM only — never state, so this cannot cascade a render
  useEffect(() => {
    document.documentElement.dataset.depth = depth;
  }, [depth]);

  const value = useMemo(
    () => ({ depth, setDepth, deep: depth === "deep" }),
    [depth, setDepth],
  );

  return (
    <DepthCtx.Provider value={value}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>{children}</MotionConfig>
    </DepthCtx.Provider>
  );
}

export const useDepth = () => useContext(DepthCtx);
