"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";
import { profile } from "@/data/site";
import styles from "./portfolio.module.css";

export default function Introduction() {
  const eyes = useRef<SVGGElement>(null);

  function look(event: PointerEvent<HTMLDivElement>) {
    const face = eyes.current?.ownerSVGElement;
    if (!face || !eyes.current || event.pointerType !== "mouse" ||
        !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = face.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const distance = Math.max(80, Math.hypot(x, y));
    eyes.current.style.transform = `translate(${3 * x / distance}px, ${3 * y / distance}px)`;
  }

  function reset() {
    eyes.current?.style.removeProperty("transform");
  }

  return (
    <div className={styles.intro} onPointerMove={look} onPointerLeave={reset} onPointerCancel={reset}>
      <h1>
        Hi, I’m <em>Keshav.</em>
        <svg aria-hidden="true" className={styles.face} width="76" height="76" viewBox="0 0 80 80">
          <path fill="#f1b75a" d="M42 6C64 5 76 22 75 41S60 75 38 74 4 60 5 39 20 7 42 6Z" />
          <g fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round">
            <circle cx="25" cy="35" r="11" />
            <circle cx="55" cy="35" r="11" />
            <path d="M36 35q4-3 8 0M7 30l7 3m52 0 7-3M28 54q12 14 25-1" />
          </g>
          <g ref={eyes} className={styles.eyes} fill="currentColor">
            <ellipse cx="25" cy="35" rx="2.9" ry="4.6" />
            <ellipse cx="55" cy="35" rx="2.9" ry="4.6" />
          </g>
        </svg>
      </h1>
      <div>
        <p>
          I’m a freelance full-stack developer in {profile.location}.
          I build websites, online shops and tools that help small teams manage orders
          and check payments. I handle the front end your customers see, the Python
          back end that runs it and deployment when you’re ready to go live.
        </p>
        <div className={styles.actions}>
          <a className={styles.button} href="#work">See my work ↓</a>
          <Link className={styles.link} href="/services">Explore services</Link>
        </div>
      </div>
    </div>
  );
}
