"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export type JsonTab = {
  id: string;
  label: string;
  note: string;
  payload: unknown;
};

/** Minimal syntax highlighter — enough to make a payload readable, no dependency. */
function highlight(json: string) {
  const escaped = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "text-amber-300"; // number
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "text-cyan-300" : "text-emerald-300";
      } else if (/true|false/.test(match)) {
        cls = "text-violet-300";
      } else if (/null/.test(match)) {
        cls = "text-white/58";
      }
      return `<span class="${cls}">${match}</span>`;
    },
  );
}

export default function JsonViewer({
  title,
  tabs,
}: {
  title: string;
  tabs: JsonTab[];
}) {
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  const json = JSON.stringify(tab.payload, null, 2);

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#07070f]">
      <div className="flex flex-wrap items-center gap-1 border-b border-white/8 bg-white/[0.03] px-2.5 py-2">
        <span className="mr-2 px-1.5 font-mono text-[12px] fine:text-[11px] text-white/62">{title}</span>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`relative rounded-md px-2.5 py-1 font-mono text-[12px] fine:text-[11px] transition-colors ${
              active === t.id ? "text-ink-950" : "text-white/65 hover:text-white/80"
            }`}
          >
            {active === t.id && (
              <motion.span
                layoutId={`json-tab-${title}`}
                className="absolute inset-0 rounded-md bg-glow-cyan"
                transition={{ type: "spring", stiffness: 340, damping: 30 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <p className="border-b border-white/8 px-4 py-2 text-[13px] fine:text-[12px] text-white/62">
        {tab.note}
      </p>

      <pre className="max-h-[300px] overflow-auto px-4 py-3.5 font-mono text-[12.5px] fine:text-[11.5px] leading-[1.7] text-white/70">
        <code dangerouslySetInnerHTML={{ __html: highlight(json) }} />
      </pre>
    </div>
  );
}
