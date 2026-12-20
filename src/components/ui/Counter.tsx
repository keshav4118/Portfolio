"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./useMotionPreference";

/**
 * One number, one element, no duplicate.
 *
 * The markup renders the real value, so a crawler, a reader-mode parser or a
 * visitor with JS disabled reads "10M+" — never "0M+", and never "10M+0M+"
 * from a screen-reader copy sitting beside an animated one. `aria-label` keeps
 * the accessible name pinned to the final value while the visible text ticks,
 * so assistive tech is never read a number mid-count.
 *
 * Only enhance offscreen figures. Never leave a zero waiting on an observer.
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
  const reduced = useMotionPreference();
  const [value, setValue] = useState(to);
  const played = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (reduced || played.current || !el || !("IntersectionObserver" in window) ||
        el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      played.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(Math.max(0, now - start) / duration, 1);
        setValue(Math.round((p === 1 ? 1 : 1 - Math.pow(2, -10 * p)) * to));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (played.current) setValue(to);
    };
  }, [reduced, to, duration]);

  const final = `${prefix}${to}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums" aria-label={final} role="text">
      <span aria-hidden="true">
        {prefix}
        {reduced ? to : value}
        {suffix}
      </span>
    </span>
  );
}
