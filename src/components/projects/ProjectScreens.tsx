"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { DiagramKey } from "@/data/site";
import styles from "./ProjectScreens.module.css";

const qaScreens = [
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

type Gallery = {
  title: string;
  kind: "screenshots" | "illustrations";
  label: string;
  screens: typeof qaScreens;
};

const illustration = { width: 1200, height: 780 };

const galleries: Partial<Record<DiagramKey, Gallery>> = {
  "qa-platform": {
    title: "QA Automation", kind: "screenshots", label: "Demo data", screens: qaScreens,
  },
  agents: {
    title: "AI Development", kind: "illustrations", label: "Illustrated example",
    screens: [
      {
        ...illustration, title: "Plan", src: "/ai-plan.svg",
        alt: "Planner scores of 0.68 and 0.92 on opposite sides of the 0.80 threshold",
        caption: "The first plan goes back for another try. The second is ready to break into tasks. The score is the planner’s estimate, not a test result.",
      },
      {
        ...illustration, title: "Files", src: "/ai-guard.svg",
        alt: "The backend creates models.py and the file manager rejects a frontend overwrite",
        caption: "In a local check, the file manager kept the original booking model when a different writer tried to replace it.",
      },
      {
        ...illustration, title: "Guide", src: "/ai-guide.svg",
        alt: "Studio Bookings setup notes with Django and React ports and an endpoint to list classes",
        caption: "These details come from the HOWTO.md generated for a sample plan. A developer still needs to run and test the app.",
      },
    ],
  },
  hrms: {
    title: "AuditReady HRMS", kind: "screenshots", label: "Demo data",
    screens: [
      {
        title: "Payroll", src: "/hrms-payroll.png", width: 2460, height: 1395,
        alt: "AuditReady Payroll Control Center showing November awaiting review and October released",
        caption: "November’s gross pay is 860,000. After 82,000 in deductions, the reviewer needs to check a net total of 778,000.",
      },
      {
        title: "Approvals", src: "/hrms-approvals.png", width: 2460, height: 1665,
        alt: "The approval queue shows the November payroll submission alongside leave and document decisions",
        caption: "Payroll run #24 is ready for review. The queue shows who submitted it and their note to the reviewer.",
      },
      {
        title: "Audit", src: "/hrms-audit.png", width: 2460, height: 1587,
        alt: "Audit log showing the payroll desk submitted run 24 on November 28",
        caption: "The same run appears in the audit log. A reviewer can trace the submission back to the payroll desk and its timestamp.",
      },
    ],
  },
  devsecops: {
    title: "DevSecOps", kind: "illustrations", label: "Illustrated example",
    screens: [
      {
        ...illustration, title: "Checks", src: "/release-checks.svg",
        alt: "Code, dependency and infrastructure checks put example build 042 on hold",
        caption: "A critical finding stops this example build before the image reaches the registry.",
      },
      {
        ...illustration, title: "Decision", src: "/release-gate.svg",
        alt: "Example build 042 is blocked and build 043 passes the release check",
        caption: "The team fixes the issue and checks a fresh build. Only the new image proceeds to the registry.",
      },
      {
        ...illustration, title: "Reports", src: "/release-reports.svg",
        alt: "Illustrated HTML release summary and Excel breakdown of individual checks",
        caption: "The HTML report gives the release decision at a glance. The spreadsheet lets a reviewer examine individual checks.",
      },
    ],
  },
};

export function ProjectGallery({ id }: { id: DiagramKey }) {
  const gallery = galleries[id];
  return gallery ? <GalleryViews key={id} gallery={gallery} /> : null;
}

function GalleryViews({ gallery }: { gallery: Gallery }) {
  const { screens, kind, title: project } = gallery;
  const [current, select] = useState(0);
  const { title, src, width, height, alt, caption } = screens[current];
  return (
    <figure className={styles.gallery} aria-label={`${project} ${kind}`}>
      <div className={styles.tabs} role="group" aria-label="Choose a view">
        {screens.map((screen, index) => (
          <button key={screen.title} type="button" aria-pressed={index === current}
            onClick={() => select(index)}>{screen.title}</button>
        ))}
      </div>
      <a className={styles.canvas} href={src} target="_blank" rel="noopener noreferrer"
        aria-label={`Open ${title} image at full size in a new tab`}>
        <Image key={src} src={src} alt={alt} width={width} height={height} unoptimized loading="eager" />
      </a>
      <figcaption aria-live="polite">
        <strong>{gallery.label}</strong> · {caption}
        <span>Open the image for full size ↗</span>
      </figcaption>
    </figure>
  );
}

export function ProjectPreview({ id, name }: { id: DiagramKey; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const gallery = galleries[id];
  if (!gallery) return null;
  const { screens, title, kind } = gallery;
  const { src, alt, width, height } = screens[0];
  return (
    <>
      <a className={styles.preview} href={src} aria-haspopup="dialog" data-project={id} aria-label={`View ${name} ${kind}`}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setOpen(true);
          dialog.current.showModal();
        }}>
        <Image src={src} alt={alt} width={width} height={height} unoptimized />
        <span>{kind === "screenshots" ? `Demo data · ${screens.length} screens` : `${screens.length} illustrations`} <span aria-hidden="true">⤢</span></span>
      </a>
      <dialog className={styles.dialog} ref={dialog} aria-label={`${name} ${kind}`}
        onClose={() => setOpen(false)}>
        <div className={styles.bar}>
          <strong>{title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {open && <GalleryViews gallery={gallery} />}
      </dialog>
    </>
  );
}
