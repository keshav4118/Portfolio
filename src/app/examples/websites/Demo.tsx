"use client";

import { useEffect, useRef, useState } from "react";
import css from "./gallery.module.css";

export default function Demo({ id, name, back }: { id: string; name: string; back: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const basket = new Map<string, string>();
    const receive = (event: MessageEvent) => {
      const child = frame.current?.contentWindow;
      if (!child || event.source !== child || event.origin !== "null") return;
      const data = event.data;
      if (data?.type === "sample-ready") {
        child.postMessage({ type: "sample-start", entries: [...basket] }, "*");
      }
      if (data?.type === "sample-loaded") setReady(true);
      if (data?.type === "basket" && typeof data.key === "string" &&
          /^(?:kit:[\w-]+:bag|tomari:box|landslide\.bag\.v1|frostpaw-kit-v1)$/.test(data.key) &&
          typeof data.value === "string" && data.value.length < 12000 && basket.size < 16) {
        basket.set(data.key, data.value);
        child.postMessage({type:"basket-received",key:data.key},"*");
      }
    };
    window.addEventListener("message", receive);
    const timer = setTimeout(() => setFailed(true), 10000);
    const origin = "/samples";
    if (frame.current) frame.current.src = origin + "/" + id + "/index.html";
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
    };
  }, [id]);
  return <main className={css.viewer} data-expanded={expanded}>
    <div className={css.ribbon}>
      <a href={back}>← Back to examples</a>
      <h1>{name} · Fictional frontend demo</h1>
      <button type="button" aria-pressed={expanded} onClick={()=>setExpanded(!expanded)}>
        {expanded ? "Show toolbar" : "Full view"}
      </button>
      <p>Sample data only. Text fields are locked. No real orders, bookings, payments or messages.</p>
    </div>
    {!ready && <p role="status">{failed
      ? <>Taking longer than expected. <button type="button" onClick={() => window.location.reload()}>Retry demo</button></>
      : "Opening demo…"}</p>}
    <iframe ref={frame} title={name + " interactive sample"} sandbox="allow-scripts"
      referrerPolicy="no-referrer" allow="camera 'none'; microphone 'none'; geolocation 'none'; clipboard-write 'none'; clipboard-read 'none'" />
  </main>;
}
