"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * One number, one element, no duplicate.
 *
 * The markup renders the real value, so a crawler, a reader-mode parser or a
 * visitor with JS disabled reads "10M+" — never "0M+", and never "10M+0M+"
 * from a screen-reader copy sitting beside an animated one. `aria-label` keeps
 * the accessible name pinned to the final value while the visible text ticks,
 * so assistive tech is never read a number mid-count.
 *
 * JavaScript rewinds to zero only after hydration, and only for an element
 * that has not been seen yet — so nothing ever flashes backwards on screen.
 */
export default function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(to);
  const rewound = useRef(false);

  // after hydration, drop to zero so there is something to count up from
  useEffect(() => {
    if (reduced || rewound.current || inView) return;
    rewound.current = true;
    setValue(0);
  }, [reduced, inView]);

  useEffect(() => {
    if (!inView || reduced || !rewound.current) return;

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

  const final = `${prefix}${to}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums" aria-label={final} role="text">
      <span aria-hidden="true">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}
