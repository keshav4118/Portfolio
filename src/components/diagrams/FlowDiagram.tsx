"use client";

import { motion } from "framer-motion";
import { useId } from "react";

/* -------------------------------------------------------------------------- */
/*  A tiny declarative flow-diagram renderer.                                  */
/*  Nodes sit on a grid; edges are drawn as straight or elbowed paths between   */
/*  the nearest anchor points. Each project supplies data, not SVG.            */
/* -------------------------------------------------------------------------- */

export type NodeKind = "source" | "process" | "store" | "gate" | "output" | "agent";

export type FlowNode = {
  id: string;
  label: string;
  sub?: string;
  col: number;
  row: number;
  kind: NodeKind;
  /** span extra columns (default 1) */
  span?: number;
};

export type FlowEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** route the edge back leftwards (feedback loops) */
  back?: boolean;
};

export type Flow = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  lanes?: { row: number; label: string }[];
};

const NODE_W = 148;
const NODE_H = 54;
const GAP_X = 46;
const GAP_Y = 30;
const PAD = 14;

const KIND: Record<NodeKind, { stroke: string; fill: string; text: string; accent: string }> = {
  source: { stroke: "#22d3ee", fill: "rgba(34,211,238,0.10)", text: "#a5f3fc", accent: "#22d3ee" },
  process: { stroke: "#8b5cf6", fill: "rgba(139,92,246,0.10)", text: "#ddd6fe", accent: "#8b5cf6" },
  agent: { stroke: "#d946ef", fill: "rgba(217,70,239,0.10)", text: "#f5d0fe", accent: "#d946ef" },
  store: { stroke: "#34d399", fill: "rgba(52,211,153,0.10)", text: "#a7f3d0", accent: "#34d399" },
  gate: { stroke: "#fbbf24", fill: "rgba(251,191,36,0.10)", text: "#fde68a", accent: "#fbbf24" },
  output: { stroke: "#38bdf8", fill: "rgba(56,189,248,0.10)", text: "#bae6fd", accent: "#38bdf8" },
};

function x(col: number) {
  return PAD + col * (NODE_W + GAP_X);
}
function y(row: number) {
  return PAD + row * (NODE_H + GAP_Y);
}

function width(node: FlowNode) {
  const span = node.span ?? 1;
  return NODE_W * span + GAP_X * (span - 1);
}

/** Anchor points on a node's edge, chosen by the direction of travel. */
function anchors(a: FlowNode, b: FlowNode) {
  const ax = x(a.col);
  const ay = y(a.row);
  const bx = x(b.col);
  const by = y(b.row);
  const aw = width(a);
  const bw = width(b);

  // same row → horizontal
  if (a.row === b.row) {
    return bx > ax
      ? { sx: ax + aw, sy: ay + NODE_H / 2, ex: bx, ey: by + NODE_H / 2 }
      : { sx: ax, sy: ay + NODE_H / 2, ex: bx + bw, ey: by + NODE_H / 2 };
  }
  // same column → vertical
  if (a.col === b.col) {
    return by > ay
      ? { sx: ax + aw / 2, sy: ay + NODE_H, ex: bx + bw / 2, ey: by }
      : { sx: ax + aw / 2, sy: ay, ex: bx + bw / 2, ey: by + NODE_H };
  }
  // diagonal → leave horizontally, arrive vertically
  return bx > ax
    ? { sx: ax + aw, sy: ay + NODE_H / 2, ex: bx + bw / 2, ey: by > ay ? by : by + NODE_H }
    : { sx: ax, sy: ay + NODE_H / 2, ex: bx + bw / 2, ey: by > ay ? by : by + NODE_H };
}

function edgePath(a: FlowNode, b: FlowNode, back?: boolean) {
  const { sx, sy, ex, ey } = anchors(a, b);

  if (back) {
    // route under the row so feedback loops never cross a node
    const dip = Math.max(sy, ey) + NODE_H / 2 + 14;
    return `M ${sx} ${sy} V ${dip} H ${ex} V ${ey}`;
  }
  if (a.row === b.row || a.col === b.col) {
    return `M ${sx} ${sy} L ${ex} ${ey}`;
  }
  const midX = sx + (ex - sx) / 2;
  return `M ${sx} ${sy} H ${midX} V ${ey} H ${ex}`;
}

export default function FlowDiagram({ flow, title }: { flow: Flow; title: string }) {
  const uid = useId().replace(/:/g, "");
  const byId = new Map(flow.nodes.map((n) => [n.id, n]));

  const maxCol = Math.max(...flow.nodes.map((n) => n.col + (n.span ?? 1) - 1));
  const maxRow = Math.max(...flow.nodes.map((n) => n.row));
  const w = x(maxCol) + NODE_W + PAD;
  const h = y(maxRow) + NODE_H + PAD + 26; // room for a back-edge dip

  return (
    <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={`${title} architecture diagram`}
        className="h-auto w-full min-w-[560px]"
      >
        <defs>
          <marker
            id={`arrow-${uid}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.32)" />
          </marker>
        </defs>

        {/* lane labels */}
        {flow.lanes?.map((lane) => (
          <text
            key={lane.row}
            x={4}
            y={y(lane.row) - 8}
            fill="rgba(255,255,255,0.55)"
            fontSize="9"
            fontFamily="var(--font-mono, monospace)"
            letterSpacing="1.4"
          >
            {lane.label.toUpperCase()}
          </text>
        ))}

        {/* edges */}
        {flow.edges.map((e, i) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          return (
            <motion.path
              key={`${e.from}-${e.to}-${i}`}
              d={edgePath(a, b, e.back)}
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.25"
              strokeDasharray={e.dashed ? "4 4" : undefined}
              markerEnd={`url(#arrow-${uid})`}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.05, ease: "easeOut" }}
            />
          );
        })}

        {/* edge labels drawn above the paths */}
        {flow.edges.map((e, i) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b || !e.label) return null;
          const { sx, sy, ex, ey } = anchors(a, b);
          return (
            <text
              key={`lbl-${i}`}
              x={(sx + ex) / 2}
              y={(sy + ey) / 2 - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.62)"
              fontSize="8.5"
              fontFamily="var(--font-mono, monospace)"
            >
              {e.label}
            </text>
          );
        })}

        {/* nodes */}
        {flow.nodes.map((n, i) => {
          const k = KIND[n.kind];
          const nw = width(n);
          return (
            <motion.g
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.045 }}
            >
              <rect
                x={x(n.col)}
                y={y(n.row)}
                width={nw}
                height={NODE_H}
                rx="9"
                fill={k.fill}
                stroke={k.stroke}
                strokeOpacity="0.42"
                strokeWidth="1"
              />
              {/* left accent bar */}
              <rect
                x={x(n.col)}
                y={y(n.row) + 11}
                width="2.5"
                height={NODE_H - 22}
                rx="1.25"
                fill={k.accent}
                opacity="0.85"
              />
              <text
                x={x(n.col) + nw / 2}
                y={y(n.row) + (n.sub ? 22 : 31)}
                textAnchor="middle"
                fill={k.text}
                fontSize="11.5"
                fontWeight="600"
                fontFamily="var(--font-sans, sans-serif)"
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={x(n.col) + nw / 2}
                  y={y(n.row) + 37}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.62)"
                  fontSize="8.5"
                  fontFamily="var(--font-mono, monospace)"
                >
                  {n.sub}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
  );
}
