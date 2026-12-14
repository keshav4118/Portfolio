"use client";

import type { DemoKey } from "@/data/site";
import Terminal, { type TerminalLine } from "./Terminal";
import JsonViewer, { type JsonTab } from "./JsonViewer";

/* -------------------------------------------------------------------------- */
/*  Illustrative payloads and runs. Values are representative of the real       */
/*  systems' shapes — they are simulations for the page, not live services.     */
/* -------------------------------------------------------------------------- */

const reconsydeTabs: JsonTab[] = [
  {
    id: "batch",
    label: "1 · batch",
    note: "A chunked load run — memory is a function of chunk size, not file size.",
    payload: {
      batch_id: "BA_BATCH_20260830_0117",
      adapter: "hdfc_statement_v3",
      source: { file: "HDFC_AUG_2026.xlsx", rows: 1_284_402, size_mb: 386 },
      chunking: { chunk_rows: 50_000, chunks: 26, peak_worker_mb: 412 },
      workers: { queue: "ingest.high", concurrency: 8 },
      state: "STAGED",
    },
  },
  {
    id: "merge",
    label: "2 · merge",
    note: "Upsert on a deterministic business key — replaying converges, never duplicates.",
    payload: {
      batch_id: "BA_BATCH_20260830_0117",
      staging_table: "stg_hdfc_statement_v3",
      business_key: ["BA_CONTRACT", "txn_ref", "value_date"],
      merge: { inserted: 1_281_907, updated: 2_495, duplicates_collapsed: 1_842 },
      replay_safe: true,
      previous_attempt: { attempt: 1, state: "FAILED", rows_written: 0 },
    },
  },
  {
    id: "gate",
    label: "3 · balance gate",
    note: "Control totals are recomputed after the merge. A mismatch fails the run and leaves the target untouched.",
    payload: {
      batch_id: "BA_BATCH_20260830_0117",
      control_totals: {
        source_credit: "48,201,776.42",
        loaded_credit: "48,201,776.42",
        source_debit: "47,918,004.10",
        loaded_debit: "47,918,004.10",
        delta: "0.00",
      },
      status: "PASS",
      committed_at: "2026-08-30T01:19:44+05:30",
      audit_table_version: 1174,
    },
  },
];

const roadmapLines: TerminalLine[] = [
  { text: "codelab submit two-sum --day 42", kind: "cmd" },
  { text: "booting pyodide (CPython → wasm) in worker…", kind: "dim", delay: 520 },
  { text: "  runtime ready in 812ms", kind: "out" },
  { text: "", kind: "out" },
  { text: "visible tests", kind: "dim", delay: 260 },
  { text: "  ✓ two_sum([2,7,11,15], 9) == [0,1]", kind: "ok" },
  { text: "  ✓ two_sum([3,2,4], 6)     == [1,2]", kind: "ok" },
  { text: "hidden tests", kind: "dim", delay: 300 },
  { text: "  ✓ duplicate values", kind: "ok" },
  { text: "  ✓ negative integers", kind: "ok" },
  { text: "  ✓ 10k-element array (no TLE)", kind: "ok" },
  { text: "", kind: "out" },
  { text: "VERDICT   accepted  ·  5/5", kind: "ok", delay: 400 },
  { text: "complexity  O(n) time · O(n) space  (reference: O(n)/O(n))", kind: "out" },
  { text: "day 42 unlocked → theory checked + assignment submitted", kind: "warn", delay: 380 },
  { text: "streak 17 days · 63/150 roadmap complete", kind: "dim" },
];

export function Demo({ demo }: { demo: DemoKey }) {
  switch (demo) {
    case "reconsyde-json":
      return <JsonViewer title="reconsyde · ingest" tabs={reconsydeTabs} />;
    case "roadmap-terminal":
      return <Terminal title="code-lab" lines={roadmapLines} />;
  }
}
