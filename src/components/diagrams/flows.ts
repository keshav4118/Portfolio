import type { Flow } from "./FlowDiagram";
import type { DiagramKey } from "@/data/site";

export const FLOWS: Record<DiagramKey, Flow> = {
  /* ---------------------------------------------------------------------- */
  reconsyde: {
    lanes: [
      { row: 0, label: "ingest" },
      { row: 1, label: "process" },
      { row: 2, label: "serve" },
    ],
    nodes: [
      { id: "files", label: "Source files", sub: "xlsx · csv · pdf", col: 0, row: 0, kind: "source" },
      { id: "adapter", label: "Adapter", sub: "dtypes · rules", col: 1, row: 0, kind: "process" },
      { id: "chunk", label: "Chunked reader", sub: "bounded memory", col: 2, row: 0, kind: "process" },
      { id: "stage", label: "Staging table", sub: "business key", col: 3, row: 0, kind: "store" },

      { id: "celery", label: "Celery workers", sub: "Redis broker", col: 0, row: 1, kind: "process" },
      { id: "merge", label: "Idempotent merge", sub: "upsert · dedup", col: 1, row: 1, kind: "process" },
      { id: "balance", label: "Balance gate", sub: "control totals", col: 2, row: 1, kind: "gate" },
      { id: "pg", label: "PostgreSQL", sub: "recon tables", col: 3, row: 1, kind: "store" },

      { id: "cache", label: "Redis cache", sub: "version-gated", col: 1, row: 2, kind: "store" },
      { id: "audit", label: "Audit Trail API", sub: "BRIN + B-tree", col: 2, row: 2, kind: "output" },
      { id: "ui", label: "Console", sub: "Angular · D3", col: 3, row: 2, kind: "output" },
    ],
    edges: [
      { from: "files", to: "adapter" },
      { from: "adapter", to: "chunk" },
      { from: "chunk", to: "stage" },
      { from: "celery", to: "merge" },
      { from: "stage", to: "merge", label: "batch" },
      { from: "merge", to: "balance" },
      { from: "balance", to: "pg", label: "commit" },
      { from: "balance", to: "merge", label: "fail → replay", back: true, dashed: true },
      { from: "pg", to: "audit" },
      { from: "cache", to: "audit", dashed: true },
      { from: "audit", to: "ui" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  "qa-platform": {
    lanes: [
      { row: 0, label: "compile" },
      { row: 1, label: "execute" },
      { row: 2, label: "report" },
    ],
    nodes: [
      { id: "xlsx", label: "Excel template", sub: "client test cases", col: 0, row: 0, kind: "source" },
      { id: "parser", label: "Parser", sub: "FastAPI", col: 1, row: 0, kind: "process" },
      { id: "model", label: "JSON test model", sub: "Pydantic-validated", col: 2, row: 0, kind: "store" },
      { id: "llm", label: "Ollama draft", sub: "human-reviewed", col: 3, row: 0, kind: "agent" },

      { id: "engine", label: "Plugin engine", sub: "scheduler", col: 0, row: 1, kind: "process" },
      { id: "ui", label: "Playwright", sub: "UI runner", col: 1, row: 1, kind: "process" },
      { id: "api", label: "httpx", sub: "API runner", col: 2, row: 1, kind: "process" },
      { id: "perf", label: "k6 / Locust", sub: "load · soak", col: 3, row: 1, kind: "process" },

      { id: "sec", label: "ZAP / sqlmap", sub: "security", col: 0, row: 2, kind: "process" },
      { id: "evidence", label: "Evidence store", sub: "sanitised", col: 1, row: 2, kind: "store" },
      { id: "verdict", label: "Release verdict", sub: "gate", col: 2, row: 2, kind: "gate" },
      { id: "report", label: "Report", sub: "HTML · Excel", col: 3, row: 2, kind: "output" },
    ],
    edges: [
      { from: "xlsx", to: "parser" },
      { from: "parser", to: "model" },
      { from: "llm", to: "model", label: "approved", dashed: true },
      { from: "model", to: "engine" },
      { from: "engine", to: "ui" },
      { from: "ui", to: "api" },
      { from: "api", to: "perf" },
      { from: "perf", to: "sec" },
      { from: "sec", to: "evidence" },
      { from: "evidence", to: "verdict" },
      { from: "verdict", to: "report" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  agents: {
    lanes: [
      { row: 0, label: "plan" },
      { row: 1, label: "generate" },
      { row: 2, label: "verify" },
    ],
    nodes: [
      { id: "prompt", label: "Product prompt", sub: "natural language", col: 0, row: 0, kind: "source" },
      { id: "planner", label: "Planner", sub: "confidence score", col: 1, row: 0, kind: "agent" },
      { id: "validator", label: "Plan validator", sub: "≥ 0.80 or retry", col: 2, row: 0, kind: "gate" },
      { id: "rag", label: "ChromaDB", sub: "project memory", col: 3, row: 0, kind: "store" },

      { id: "splitter", label: "Task splitter", sub: "typed contracts", col: 0, row: 1, kind: "agent" },
      { id: "backend", label: "Backend agent", sub: "Django", col: 1, row: 1, kind: "agent" },
      { id: "frontend", label: "Frontend agent", sub: "React + TS", col: 2, row: 1, kind: "agent" },
      { id: "owner", label: "FileManager", sub: "ownership guard", col: 3, row: 1, kind: "gate" },

      { id: "test", label: "Testing agent", sub: "syntax + run", col: 0, row: 2, kind: "agent" },
      { id: "fix", label: "Fix agent", sub: "self-healing", col: 1, row: 2, kind: "agent" },
      { id: "git", label: "Git checkpoint", sub: "per stage", col: 2, row: 2, kind: "store" },
      { id: "out", label: "Generated app", sub: "+ HOWTO.md", col: 3, row: 2, kind: "output" },
    ],
    edges: [
      { from: "prompt", to: "planner" },
      { from: "planner", to: "validator" },
      { from: "rag", to: "planner", label: "context", dashed: true },
      { from: "validator", to: "splitter", label: "pass" },
      { from: "splitter", to: "backend" },
      { from: "backend", to: "frontend" },
      { from: "frontend", to: "owner" },
      { from: "owner", to: "test" },
      { from: "test", to: "fix", label: "fail" },
      { from: "fix", to: "test", label: "retry", back: true, dashed: true },
      { from: "fix", to: "git" },
      { from: "git", to: "out" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  hrms: {
    lanes: [
      { row: 0, label: "boundary" },
      { row: 1, label: "payroll" },
      { row: 2, label: "evidence" },
    ],
    nodes: [
      { id: "req", label: "Request", sub: "X-Tenant header", col: 0, row: 0, kind: "source" },
      { id: "tenant", label: "Tenant guard", sub: "validated vs user", col: 1, row: 0, kind: "gate" },
      { id: "rbac", label: "RBAC", sub: "role → scope", col: 2, row: 0, kind: "gate" },
      { id: "api", label: "DRF API", sub: "domain apps", col: 3, row: 0, kind: "process" },

      { id: "cycle", label: "Payroll cycle", sub: "state machine", col: 0, row: 1, kind: "process" },
      { id: "maker", label: "Maker-checker", sub: "approval trail", col: 1, row: 1, kind: "gate" },
      { id: "statutory", label: "Statutory calc", sub: "PF · ESI · PT · TDS", col: 2, row: 1, kind: "process" },
      { id: "db", label: "PostgreSQL", sub: "tenant-scoped", col: 3, row: 1, kind: "store" },

      { id: "celery", label: "Celery + Redis", sub: "SLA automation", col: 0, row: 2, kind: "process" },
      { id: "audit", label: "Audit log", sub: "immutable", col: 1, row: 2, kind: "store" },
      { id: "docs", label: "Document flow", sub: "versioned", col: 2, row: 2, kind: "store" },
      { id: "payslip", label: "Traceable payslip", sub: "rule version stored", col: 3, row: 2, kind: "output" },
    ],
    edges: [
      { from: "req", to: "tenant" },
      { from: "tenant", to: "rbac" },
      { from: "rbac", to: "api" },
      { from: "api", to: "cycle" },
      { from: "cycle", to: "maker" },
      { from: "maker", to: "statutory", label: "approved" },
      { from: "statutory", to: "db" },
      { from: "celery", to: "audit" },
      { from: "db", to: "audit", dashed: true },
      { from: "audit", to: "docs" },
      { from: "docs", to: "payslip" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  leados: {
    lanes: [
      { row: 0, label: "collect" },
      { row: 1, label: "resolve" },
      { row: 2, label: "score" },
    ],
    nodes: [
      { id: "cells", label: "Geo cells", sub: "overlapping grid", col: 0, row: 0, kind: "source" },
      { id: "collect", label: "Collector", sub: "resumable", col: 1, row: 0, kind: "process" },
      { id: "ckpt", label: "Checkpoint", sub: "per cell", col: 2, row: 0, kind: "store" },
      { id: "obs", label: "Observations", sub: "11,921 raw", col: 3, row: 0, kind: "store" },

      { id: "dedup", label: "Multi-key dedup", sub: "id · name · phone", col: 0, row: 1, kind: "process" },
      { id: "haversine", label: "Haversine gate", sub: "exact 100 km", col: 1, row: 1, kind: "gate" },
      { id: "biz", label: "Businesses", sub: "2,981 retained", col: 2, row: 1, kind: "store" },
      { id: "audit", label: "Homepage audit", sub: "listed sites only", col: 3, row: 1, kind: "process" },

      { id: "score", label: "Gap scoring", sub: "evidence-linked", col: 0, row: 2, kind: "process" },
      { id: "verify", label: "Verification", sub: "freshness policy", col: 1, row: 2, kind: "gate" },
      { id: "report", label: "Opportunity report", sub: "Excel + brief", col: 2, row: 2, span: 2, kind: "output" },
    ],
    edges: [
      { from: "cells", to: "collect" },
      { from: "collect", to: "ckpt" },
      { from: "ckpt", to: "collect", label: "resume", back: true, dashed: true },
      { from: "ckpt", to: "obs" },
      { from: "obs", to: "dedup" },
      { from: "dedup", to: "haversine" },
      { from: "haversine", to: "biz" },
      { from: "biz", to: "audit" },
      { from: "audit", to: "score" },
      { from: "score", to: "verify" },
      { from: "verify", to: "report" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  tradesage: {
    lanes: [
      { row: 0, label: "signal" },
      { row: 1, label: "decide" },
      { row: 2, label: "execute" },
    ],
    nodes: [
      { id: "market", label: "Market data", sub: "OHLCV", col: 0, row: 0, kind: "source" },
      { id: "tech", label: "EMA / RSI", sub: "indicators", col: 1, row: 0, kind: "process" },
      { id: "news", label: "News feed", sub: "headlines", col: 2, row: 0, kind: "source" },
      { id: "finbert", label: "FinBERT", sub: "sentiment", col: 3, row: 0, kind: "agent" },

      { id: "rank", label: "Candidate rank", sub: "combined score", col: 0, row: 1, kind: "process" },
      { id: "quality", label: "Quality gate", sub: "drop, don't flag", col: 1, row: 1, kind: "gate" },
      { id: "risk", label: "Risk limits", sub: "exposure caps", col: 2, row: 1, kind: "gate" },
      { id: "sltp", label: "SL / TP", sub: "attached at entry", col: 3, row: 1, kind: "process" },

      { id: "lifecycle", label: "Trade lifecycle", sub: "FastAPI service", col: 0, row: 2, kind: "process" },
      { id: "journal", label: "Journal", sub: "Supabase", col: 1, row: 2, kind: "store" },
      { id: "tg", label: "Telegram control", sub: "review · override", col: 2, row: 2, kind: "output" },
      { id: "dash", label: "Dashboard", sub: "Next.js", col: 3, row: 2, kind: "output" },
    ],
    edges: [
      { from: "market", to: "tech" },
      { from: "news", to: "finbert" },
      { from: "tech", to: "rank" },
      { from: "finbert", to: "rank", dashed: true },
      { from: "rank", to: "quality" },
      { from: "quality", to: "risk", label: "pass" },
      { from: "risk", to: "sltp" },
      { from: "sltp", to: "lifecycle" },
      { from: "lifecycle", to: "journal" },
      { from: "journal", to: "tg" },
      { from: "tg", to: "dash" },
    ],
  },

  /* ---------------------------------------------------------------------- */
  devsecops: {
    lanes: [
      { row: 0, label: "build" },
      { row: 1, label: "scan" },
      { row: 2, label: "ship" },
    ],
    nodes: [
      { id: "commit", label: "Commit", sub: "feature branch", col: 0, row: 0, kind: "source" },
      { id: "jenkins", label: "Jenkins", sub: "single pipeline", col: 1, row: 0, kind: "process" },
      { id: "deps", label: "Dependency scan", sub: "OWASP DC", col: 2, row: 0, kind: "process" },
      { id: "image", label: "Docker image", sub: "the shipped artefact", col: 3, row: 0, kind: "store" },

      { id: "sonar", label: "SonarQube", sub: "quality gate", col: 0, row: 1, kind: "process" },
      { id: "semgrep", label: "Semgrep", sub: "tuned SAST", col: 1, row: 1, kind: "process" },
      { id: "gitleaks", label: "Gitleaks", sub: "secrets", col: 2, row: 1, kind: "process" },
      { id: "trivy", label: "Trivy + Checkov", sub: "image · IaC", col: 3, row: 1, kind: "process" },

      { id: "gate", label: "Fail-on-critical", sub: "expiring waivers", col: 0, row: 2, kind: "gate" },
      { id: "acr", label: "Azure ACR", sub: "publish", col: 1, row: 2, kind: "output" },
      { id: "deploy", label: "Deploy", sub: "VM / ECS", col: 2, row: 2, kind: "output" },
      { id: "post", label: "Post-deploy tests", sub: "+ audit bundle", col: 3, row: 2, kind: "gate" },
    ],
    edges: [
      { from: "commit", to: "jenkins" },
      { from: "jenkins", to: "deps" },
      { from: "deps", to: "image" },
      { from: "image", to: "sonar" },
      { from: "sonar", to: "semgrep" },
      { from: "semgrep", to: "gitleaks" },
      { from: "gitleaks", to: "trivy" },
      { from: "trivy", to: "gate" },
      { from: "gate", to: "jenkins", label: "block", back: true, dashed: true },
      { from: "gate", to: "acr", label: "clean" },
      { from: "acr", to: "deploy" },
      { from: "deploy", to: "post" },
    ],
  },
};
