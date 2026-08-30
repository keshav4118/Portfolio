"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FlowDiagram, { type Flow } from "./FlowDiagram";

/**
 * Inside a project card the flow is wider than the column, so it pans.
 * The right-edge fade disappears once you reach the end, so the affordance
 * only shows while there is actually more to see.
 */
export default function ScrollableDiagram({
  flow,
  title,
}: {
  flow: Flow;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pannable, setPannable] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const overflow = el.scrollWidth - el.clientWidth;
    setPannable(overflow > 4);
    setAtEnd(el.scrollLeft >= overflow - 4);
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div>
      <div className="relative">
        <div ref={ref} onScroll={measure} className="overflow-x-auto">
          <FlowDiagram flow={flow} title={title} />
        </div>

        {pannable && !atEnd && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink-950 to-transparent" />
        )}
      </div>

      {pannable && (
        <p className="mt-2 font-mono text-[11.5px] fine:text-[10px] text-white/55">
          Scroll to pan — the case study has it full width.
        </p>
      )}
    </div>
  );
}
