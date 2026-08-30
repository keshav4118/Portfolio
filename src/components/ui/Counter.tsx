"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * The real number is always in the HTML.
 *
 * A crawler, a reader-mode parser, a screen reader or anyone with JS disabled
 * gets "5+" — not the "0+" that a naive count-up leaves in the served markup.
 * JavaScript only drives the visual tick, and that layer is aria-hidden so a
 * screen reader is never read a number that is still counting.
 */
export default function Counter({
  to,
  suffix = "",
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);
  // no count-up under reduced motion — the number is simply the number
  const display = reduced ? to : value;

  useEffect(() => {
    if (!inView || reduced) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); // easeOutExpo
      setValue(Math.round(eased * to));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only" data-print-real>
        {to}
        {suffix}
      </span>
      <span aria-hidden data-print-anim>
        {display}
        {suffix}
      </span>
    </span>
  );
}
