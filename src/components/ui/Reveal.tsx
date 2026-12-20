"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 10 },
  down: { x: 0, y: -10 },
  left: { x: 10, y: 0 },
  right: { x: -10, y: 0 },
  none: { x: 0, y: 0 },
};

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
  amount = 0.25,
}: {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !el.animate || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    // Never hide content or rewind a section already on screen during hydration.
    if (!motion.matches || el.getBoundingClientRect().top < window.innerHeight) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < amount) return;
      observer.disconnect();
      if (!motion.matches || el.matches(":focus-within")) return;
      const { x, y } = offset[direction];
      animation = el.animate(
        [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
        { duration: 260, delay: Math.min(delay * 1000, 100), fill: "backwards",
          easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }, { threshold: amount });
    observer.observe(el);
    const cancel = () => {
      observer.disconnect();
      animation?.cancel();
    };
    motion.addEventListener("change", cancel);
    el.addEventListener("focusin", cancel);
    return () => {
      cancel();
      motion.removeEventListener("change", cancel);
      el.removeEventListener("focusin", cancel);
    };
  }, [amount, delay, direction]);

  return <div ref={ref} className={className}>{children}</div>;
}
