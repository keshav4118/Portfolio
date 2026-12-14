"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./QaScreens.module.css";

const screens = [
  {
    title: "Overview",
    src: "/qa-overview.png",
    width: 2360, height: 1532,
    alt: "Release dashboard with automation coverage, passed tests, failures and bug counts",
    caption: "Four projects are ready. Two need a closer look before release.",
  },
  {
    title: "Test runs",
    src: "/qa-runs.png",
    width: 1832, height: 716,
    alt: "Six test runs with two failed checks in Billing and one in Support",
    caption: "Three checks failed. The run history narrows them down to Billing and Support.",
  },
  {
    title: "Bugs",
    src: "/qa-bugs.png",
    width: 1832, height: 954,
    alt: "Bug tracker showing priority, severity and which fixes are ready for a retest",
    caption: "A duplicate refund is still open. Invoice rounding is ready to test again.",
  },
];

export function QaGallery() {
  const [current, select] = useState(0);
  const { title, src, width, height, alt, caption } = screens[current];
  return (
    <figure className={styles.gallery} aria-label="QA screenshots">
      <div className={styles.tabs} role="group" aria-label="Choose a screenshot">
        {screens.map((screen, index) => (
          <button key={screen.title} type="button" aria-pressed={index === current}
            onClick={() => select(index)}>{screen.title}</button>
        ))}
      </div>
      <a className={styles.canvas} href={src} target="_blank" rel="noopener noreferrer"
        aria-label={`Open ${title} screenshot at full size in a new tab`}>
        <Image key={src} src={src} alt={alt} width={width} height={height} unoptimized loading="eager" />
      </a>
      <figcaption aria-live="polite">
        <strong>Demo data</strong> · {caption}
        <span>Open the image for full size ↗</span>
      </figcaption>
    </figure>
  );
}

export function QaPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { src, alt, width, height } = screens[0];
  return (
    <>
      <a className={styles.preview} href={src} aria-haspopup="dialog" aria-label="View QA screenshots"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setOpen(true);
          dialog.current.showModal();
        }}>
        <Image src={src} alt={alt} width={width} height={height} unoptimized />
        <span>Demo data · 3 screens <span aria-hidden="true">⤢</span></span>
      </a>
      <dialog className={styles.dialog} ref={dialog} aria-label="Generic QA Automation Tool screenshots"
        onClose={() => setOpen(false)}>
        <div className={styles.bar}>
          <strong>QA Automation</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {open && <QaGallery />}
      </dialog>
    </>
  );
}
