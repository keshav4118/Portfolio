"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Depth = "brief" | "deep";

/**
 * One page, two readers.
 *
 * A recruiter wants impact, progression, three systems and a way to make
 * contact — sixty seconds. An engineering manager wants the architecture, the
 * trade-offs and the measurements. Rather than hiding content from either,
 * depth decides what is expanded by default; everything stays reachable and
 * everything stays in the DOM, so this never costs a crawler or a screen
 * reader anything.
 */
const DepthCtx = createContext<{
  depth: Depth;
  setDepth: (d: Depth) => void;
  deep: boolean;
}>({ depth: "brief", setDepth: () => {}, deep: false });

export function DepthProvider({ children }: { children: ReactNode }) {
  const [depth, setDepthState] = useState<Depth>("brief");

  const setDepth = useCallback((d: Depth) => {
    setDepthState(d);
    document.documentElement.dataset.depth = d;
  }, []);

  const value = useMemo(
    () => ({ depth, setDepth, deep: depth === "deep" }),
    [depth, setDepth],
  );

  return <DepthCtx.Provider value={value}>{children}</DepthCtx.Provider>;
}

export const useDepth = () => useContext(DepthCtx);
