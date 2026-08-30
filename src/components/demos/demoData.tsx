"use client";

import type { DemoKey } from "@/data/site";
import Terminal, { type TerminalLine } from "./Terminal";
import JsonViewer, { type JsonTab } from "./JsonViewer";

/* -------------------------------------------------------------------------- */
/*  Illustrative payloads and runs. Values are representative of the real       */
/*  systems' shapes — they are simulations for the page, not live services.     */
/* -------------------------------------------------------------------------- */

const leadosTabs: JsonTab[] = [
  {
    id: "raw",
    label: "1 · observations",
    note: "The same business seen three times across overlapping collection cells.",
    payload: {
      cell: "IND-22",
      observations: [
        {
          observation_id: "obs_8f21c4",
          name: "Sharma Dental Care",
          phone: "+91 731 402 7781",
          lat: 22.71956,
          lng: 75.85772,
          website: "http://sharmadental.in",
          seen_at: "2026-08-04T09:12:44Z",
        },
        {
          observation_id: "obs_a17e90",
          name: "Sharma Dental Care Pvt Ltd",
          phone: "+917314027781",
          lat: 22.71961,
          lng: 75.8578,
          website: "sharmadental.in",
          seen_at: "2026-08-04T11:47:02Z",
        },
        {
          observation_id: "obs_c3b115",
          name: "SHARMA DENTAL",
          phone: null,
          lat: 22.7196,
          lng: 75.85769,
          website: null,
          seen_at: "2026-08-04T14:05:19Z",
        },
      ],
    },
  },
  {
    id: "dedup",
    label: "2 · resolved",
    note: "Merged on a key cascade, then checked against the exact territory radius.",
    payload: {
      business_id: "biz_3f7a21",
      canonical_name: "Sharma Dental Care",
      merged_from: ["obs_8f21c4", "obs_a17e90", "obs_c3b115"],
      match_keys: [
        { key: "normalised_phone", value: "917314027781", matched: 2 },
        { key: "domain", value: "sharmadental.in", matched: 2 },
        { key: "name_slug+geo", value: "sharma-dental-care@22.7196,75.8577", matched: 3 },
      ],
      geo: {
        lat: 22.71959,
        lng: 75.85774,
        haversine_km_from_centre: 12.47,
        radius_limit_km: 100,
        within_radius: true,
      },
      first_seen: "2026-08-04T09:12:44Z",
      confidence: 0.94,
    },
  },
  {
    id: "score",
    label: "3 · scored",
    note: "Every component links to the observation that produced it — no unsourced claims.",
    payload: {
      business_id: "biz_3f7a21",
      potential_client_score: 72,
      interpretation: "Evidence of a fixable digital gap — not a judgement of the business.",
      components: [
        { signal: "no_https", weight: 18, evidence: "audit_2f91:scheme=http" },
        { signal: "no_mobile_viewport", weight: 15, evidence: "audit_2f91:viewport=absent" },
        { signal: "lcp_over_4s", weight: 14, value: "5.8s", evidence: "audit_2f91:lcp" },
        { signal: "no_structured_data", weight: 13, evidence: "audit_2f91:jsonld=0" },
        { signal: "title_missing_locality", weight: 12, evidence: "audit_2f91:title" },
      ],
      verified_at: "2026-08-04T14:22:10Z",
      freshness_policy: "re-verify after 30 days",
    },
  },
];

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

const qaLines: TerminalLine[] = [
  { text: "qa-platform run --suite acme-web --env staging", kind: "cmd" },
  { text: "compiling  acme_regression_v4.xlsx", kind: "dim", delay: 380 },
  { text: "  → 61 cases · 4 roles · 3 data sets", kind: "out" },
  { text: "  → pydantic validation ................ ok", kind: "ok" },
  { text: "planning execution", kind: "dim", delay: 300 },
  { text: "  ui        playwright   38 cases", kind: "out" },
  { text: "  api       httpx        17 cases", kind: "out" },
  { text: "  perf      k6           4 profiles", kind: "out" },
  { text: "  security  zap          2 scans", kind: "out" },
  { text: "", kind: "out" },
  { text: "running ui/playwright  ████████████████  38/38", kind: "ok", delay: 700 },
  { text: "running api/httpx      ████████████████  17/17", kind: "ok", delay: 500 },
  { text: "running perf/k6        p95 412ms  (budget 800ms)", kind: "ok", delay: 500 },
  { text: "running security/zap   0 high · 2 informational", kind: "warn", delay: 450 },
  { text: "", kind: "out" },
  { text: "evidence  247 artefacts captured, sanitised", kind: "dim" },
  { text: "VERDICT   RELEASE-READY  61/61 passed", kind: "ok", delay: 420 },
  { text: "report    ./out/acme-staging-20260830.html", kind: "dim" },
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
    case "leados-json":
      return <JsonViewer title="leados · pipeline" tabs={leadosTabs} />;
    case "reconsyde-json":
      return <JsonViewer title="reconsyde · ingest" tabs={reconsydeTabs} />;
    case "qa-terminal":
      return <Terminal title="qa-platform" lines={qaLines} />;
    case "roadmap-terminal":
      return <Terminal title="code-lab" lines={roadmapLines} />;
  }
}
