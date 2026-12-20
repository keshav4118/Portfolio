"use client";

import { motion, useScroll, useSpring } from "framer-motion";

import { useMotionPreference } from "./useMotionPreference";

export default function ScrollProgress() {
  return useMotionPreference() ? null : <ProgressBar />;
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      data-print-hide
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-glow-cyan via-glow-violet to-glow-fuchsia"
    />
  );
}
