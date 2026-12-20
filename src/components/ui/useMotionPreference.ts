"use client";

import { useSyncExternalStore } from "react";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const motionSnapshot = () => window.matchMedia(MOTION_QUERY).matches;

export function useMotionPreference() {
  // Default to a static render before the browser preference is available.
  return useSyncExternalStore(subscribeMotion, motionSnapshot, () => true);
}
