export const siteUrl = "https://portfolio-keshav-iota.vercel.app";

export const profile = {
  name: "Keshav Sharma",
  firstName: "Keshav",
  lastName: "Sharma",
  title: "Python Backend Engineer",
  subtitle: "Applied AI · Technical Lead",
  /** the full identity line, used in the hero and social card */
  identity: "Python Backend Engineer · Applied AI · Technical Lead",
  /** cycled by the hero typewriter — the three parts of `identity` */
  roles: ["Python Backend Engineer", "Applied AI", "Technical Lead"],
  /** one truth, used in the hero, the contact block, the footer and the OG card */
  location: "Gurgaon, India",
  openTo: "Open to relocation & remote",
  availability: "Gurgaon, India · open to relocation & remote",
  email: "keshav4118@gmail.com",
  phone: "+91 79744 65705",
  phoneHref: "+917974465705",
  linkedin: "https://www.linkedin.com/in/keshav-sharma-4327931b0/",
  github: "https://github.com/keshav4118",
  resume: "/Keshav_Sharma_Resume.pdf",
  headline: "I led a team of six engineers at BancApp.",
  summary:
    "At BancApp I worked on how ReconSyde reads files, matches transactions and shows auditors why two records matched.",
  summary2:
    "I also build tools for testing software. Recently I’ve been exploring how AI can help with planning and writing code, and where a person still needs to check the result.",
};

/** The four that do the most work in the first fifteen seconds. */
export const stats = [
  { value: 10, suffix: "M+", label: "transactions / day", note: "reconciled, and auditable" },
  { value: 3, suffix: "\u00d7", label: "ETL throughput", note: "on the same hardware" },
  { value: 40, suffix: "%", prefix: "\u2212", label: "memory use", note: "chunked, streaming loads" },
  { value: 6, suffix: "", label: "engineers led", note: "as technical lead" },
];

/** Kept smaller, underneath — real but not the headline. */
export const supportingStats = [
  "5 years building backends, all of it in production",
  "70% less manual reconciliation effort",
  "80% less security-audit effort",
  "50\u201360M-row audit tables inside a 7-second budget",
];

export const highlights = [
  "Tripled ETL throughput while cutting memory use 40%",
  "Reduced manual reconciliation effort by 70%",
  "Prepared Audit Trail ops for 50–60M-row tables",
  "Decomposed a Django monolith into 15+ domain apps",
  "181 Django tests + Playwright & k6 release gates",
  "IBM RAG and Agentic AI Professional Certificate",
];

export type Skill = {
  /** the four per group shown before "explore the full toolkit" */
  core?: boolean;
  name: string;
  /** simple-icons slug; omitted skills render a monogram tile instead */
  icon?: string;
  /** shown in the hover tooltip — what I actually used it for */
  use: string;
};

export type SkillGroup = {
  title: string;
  icon: string;
  accent: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Engineering",
    icon: "server",
    accent: "cyan",
    skills: [
      { core: true, name: "Python", icon: "python", use: "Primary language for five years — reconciliation engines, ETL, agents." },
      { core: true, name: "Django", icon: "django", use: "Split a REST monolith into 15+ domain apps: auth, audit, workflow, reporting." },
      { name: "DRF", icon: "django", use: "Versioned REST contracts with RBAC across 50+ roles and throttled auth." },
      { core: true, name: "FastAPI", icon: "fastapi", use: "Async services for the QA platform and LeadOS, typed end-to-end with Pydantic." },
      { core: true, name: "Celery", icon: "celery", use: "Queue orchestration for 10M+ daily reconciliations and summary rebuilds." },
      { name: "Pydantic", icon: "pydantic", use: "Schema contracts between the Excel parser and the execution engine." },
      { core: true, name: "SQLAlchemy", icon: "sqlalchemy", use: "Core-level bulk loads and staging-table merges outside the Django ORM." },
      { name: "Pytest", icon: "pytest", use: "181 backend tests gating every Audit Trail release." },
    ],
  },
  {
    title: "Data & Scale",
    icon: "database",
    accent: "violet",
    skills: [
      { core: true, name: "PostgreSQL", icon: "postgresql", use: "50–60M-row audit tables kept inside a 7-second cold-response budget." },
      { core: true, name: "Redis", icon: "redis", use: "Filter-combination cache with table-version gating and nightly warm jobs." },
      { core: true, name: "Pandas", icon: "pandas", use: "Chunked ingestion of Excel/CSV/PDF — 3× throughput, 40% less memory." },
      { name: "NumPy", icon: "numpy", use: "Vectorised balance checks and numeric normalisation in the load path." },
      { name: "MySQL", icon: "mysql", use: "Backing store for the LetsFind business-listings API." },
      { name: "BRIN indexes", use: "pages_per_range=128, autosummarize — broad date windows without a B-tree's write cost." },
      { name: "ETL pipelines", use: "Adapter-driven ingestion with staging tables, idempotent upserts and dedup." },
      { name: "Query tuning", use: "EXPLAIN (ANALYZE, BUFFERS) on every heavy plan before it ships." },
    ],
  },
  {
    title: "AI Engineering",
    icon: "sparkles",
    accent: "fuchsia",
    skills: [
      { core: true, name: "LangGraph", icon: "langgraph", use: "Eight-agent build pipeline with confidence routing and escalation nodes." },
      { name: "LangChain", icon: "langchain", use: "Tool binding, structured output and retrieval chains across agent roles." },
      { core: true, name: "RAG", use: "Past-project context injected into the planner before every LLM call." },
      { core: true, name: "ChromaDB", use: "Vector store for project memory, scoped per run and version-controlled." },
      { core: true, name: "Ollama", icon: "ollama", use: "Local LLM drafting for QA test intent — reviewed by a human before it runs." },
      { name: "Hugging Face", icon: "huggingface", use: "FinBERT sentiment scoring over market news in TradeSage." },
      { name: "Agent design", use: "File-ownership protection and self-healing fix loops between generating agents." },
      { name: "Prompt contracts", use: "Typed task envelopes so agent output is validated, not trusted." },
    ],
  },
  {
    title: "Cloud & DevSecOps",
    icon: "shield",
    accent: "emerald",
    skills: [
      { core: true, name: "Docker", icon: "docker", use: "Reproducible builds for backend, frontend and the Playwright runner." },
      { core: true, name: "Jenkins", icon: "jenkins", use: "One gated pipeline: scan, test, publish, verify — fail-on-critical." },
      { name: "GitHub Actions", icon: "githubactions", use: "Lint, type-check and test gates on every pull request." },
      { core: true, name: "AWS", use: "EC2, S3, IAM, Secrets Manager, ECS, EFS and ElastiCache in production." },
      { name: "Azure", use: "ACR image publishing and VM-hosted deployments for client environments." },
      { name: "Linux", icon: "linux", use: "Day-to-day operating surface — systemd units, journald, cron, tuning." },
      { name: "SonarQube", icon: "sonarqubeserver", use: "Quality gate wired to fail the build on new critical issues." },
      { core: true, name: "Trivy", icon: "trivy", use: "Container and dependency scanning ahead of every registry push." },
      { name: "Semgrep", use: "Static analysis rules tuned to the codebase, not the vendor default set." },
      { name: "OWASP", icon: "owasp", use: "Dependency-Check reporting folded into the audit evidence bundle." },
    ],
  },
  {
    title: "Frontend & Quality",
    icon: "layers",
    accent: "amber",
    skills: [
      { core: true, name: "React", icon: "react", use: "Generated frontend scaffolds and the roadmap tracker's 13 views." },
      { core: true, name: "Next.js", icon: "nextdotjs", use: "App Router frontends for the QA platform, HRMS and LeadOS." },
      { core: true, name: "TypeScript", icon: "typescript", use: "Typed API clients so a backend contract change breaks the build." },
      { name: "Angular", icon: "angular", use: "45 shared components and 18 D3 chart types in the ReconSyde console." },
      { name: "Tailwind CSS", icon: "tailwindcss", use: "Token-driven design systems — including this site." },
      { core: true, name: "Playwright", use: "UI/API regression suites and the QA platform's browser execution engine." },
      { name: "Cypress", icon: "cypress", use: "Legacy end-to-end coverage on the ReconSyde Angular frontend." },
      { name: "k6", icon: "k6", use: "Load and soak profiles run as a release gate, not an afterthought." },
    ],
  },
];

// Flat list used by the 3D tag sphere
export const techSphere = [
  "Python", "Django", "FastAPI", "DRF", "Celery", "Redis", "PostgreSQL",
  "Pandas", "SQLAlchemy", "Docker", "Jenkins", "AWS", "Azure", "Linux",
  "LangChain", "LangGraph", "RAG", "ChromaDB", "Ollama", "Pytest",
  "React", "Next.js", "TypeScript", "Angular", "Playwright", "k6",
  "SonarQube", "Trivy", "Semgrep", "ETL", "REST", "CI/CD",
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Team Lead",
    company: "BancApp Automation Pvt Ltd",
    location: "Gurgaon, India",
    period: "Promoted in Jan 2023",
    points: [
      "Sustained delivery across a 6-engineer Python/Django team by owning solution design, technical planning, code review, release coordination and production issue resolution.",
      "Reduced manual reconciliation effort by 70% while processing 10M+ transactions per day by orchestrating Celery/Redis workflows with auditable, failure-aware execution.",
      "Tripled ETL throughput and reduced memory use by 40% through schema validation, encryption, chunked processing, idempotent merges and optimized Pandas/PostgreSQL data flows.",
      "Prepared Audit Trail operations for 50–60M-row tables using process-level date windows, Redis cache warming/invalidation, summary metadata, segmented exports and B-tree, BRIN, functional and composite indexes.",
      "Expanded release evidence to 181 Django tests plus Playwright UI/API and k6/Locust performance suites with consolidated HTML/Excel reporting.",
      "Reduced manual security-audit effort by 80% by enforcing Jenkins and Docker gates with Trivy, SonarQube, Semgrep, Gitleaks, Checkov and OWASP reporting.",
      "Covered ~1.5 years of client data across 120 setup tables and 100+ transaction tables with a rollback-safe migration plan, dependency mapping and repeatable loads.",
    ],
    tags: ["Django", "Celery", "Redis", "PostgreSQL", "Jenkins", "Docker", "AWS"],
  },
  {
    role: "Full Stack Developer",
    company: "BancApp Automation Pvt Ltd",
    location: "Gurgaon, India",
    period: "Apr 2022 — Dec 2022",
    points: [
      "Decomposed a Django REST monolith into 15+ domain applications, separating authentication, audit trail, workflows, reporting and dashboards — improving maintainability and reducing deploy conflicts.",
      "Streamlined deployments through Docker and Jenkins, shortening release cycles.",
      "Delivered Angular dashboards and MIS reporting utilities adopted across internal teams.",
    ],
    tags: ["Django REST", "Angular", "Docker", "Jenkins"],
  },
  {
    role: "Junior Developer",
    company: "BancApp Automation Pvt Ltd",
    location: "Gurgaon, India",
    period: "Aug 2021 — Mar 2022",
    points: [
      "Built Django reconciliation modules and responsive Bootstrap/HTML workflow interfaces supporting core reconciliation flows.",
      "Contributed to MVP releases and client demos that supported early client onboarding.",
    ],
    tags: ["Python", "Django", "Bootstrap"],
  },
];

export type DiagramKey =
  | "reconsyde"
  | "qa-platform"
  | "agents"
  | "hrms"
  | "leados"
  | "tradesage"
  | "devsecops";

export type DemoKey = "reconsyde-json" | "leados-json" | "qa-terminal" | "roadmap-terminal";

/**
 * Tier drives hierarchy, not just ordering:
 *   flagship  — one system, given its own chapter
 *   expansion — the two that show the arc: systems that test, systems that build
 *   more      — real work, compact cards
 *   lab       — personal builds, kept out of the recruiter path
 */
export type ProjectTier = "flagship" | "expansion" | "more" | "lab";

export type Project = {
  tier: ProjectTier;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  category: "Enterprise" | "AI" | "Platform" | "Product";
  accent: string;
  featured?: boolean;
  /** Production / Internal / Prototype — precise claims read as more senior */
  status?: string;
  /** what was mine, so individual contribution is impossible to misread */
  ownership?: string[];
  /** the beat this project plays in the three-step arc */
  arc?: string;
  /** architecture diagram rendered inline inside the card */
  diagram?: DiagramKey;
  /** interactive widget shown in the deep-dive modal */
  demo?: DemoKey;
  links?: { github?: string; demo?: string; writeup?: string };
  caseStudy?: {
    context: string;
    problem: string;
    approach: { title: string; body: string }[];
    outcome: string[];
  };
};

export const himandiTests = { backend: 718, browser: 63 };

export const himandi = {
  tier: "more",
  name: "HIM&I",
  category: "Product",
  status: "Live · Indian fragrance brand",
  tagline: "Online store and order management",
  description:
    "I built an online shop for an Indian perfume brand. Customers can order from their phones, and the team can see what’s been paid for, what needs packing and how many bottles are left.",
  stack: ["Next.js", "Django", "PostgreSQL", "Cashfree", "Docker"],
  metrics: [
    { value: "12", label: "fragrances" },
    { value: String(himandiTests.backend), label: "backend tests" },
    { value: String(himandiTests.browser), label: "browser tests" },
  ],
  accent: "amber",
  links: {
    demo: "https://www.himandi.in/",
    writeup: "/work/himandi",
  },
} satisfies Project;

export const bancapp = {
  tier: "more",
  name: "BancApp Automation",
  category: "Enterprise",
  status: "Company website",
  tagline: "A guide to BancApp’s financial software and services",
  description:
    "I built the company website while I worked at BancApp. Visitors can see how the team helps finance departments match payments, automate reports and analyse data, then request a quote.",
  stack: ["HTML", "CSS", "Bootstrap", "JavaScript"],
  metrics: [],
  accent: "cyan",
  links: { demo: "https://bancapp.in/" },
} satisfies Project;

export const reconsydeLinks = {
  demo: "https://www.reconsyde.io/",
  examples: "https://www.reconsyde.io/reconcilation.html",
};

export const projects: Project[] = [
  himandi,
  bancapp,
  {
    tier: "flagship",
    name: "ReconSyde",
    links: reconsydeLinks,
    status: "Production · enterprise · private client code",
    ownership: ["Solution design", "ETL optimisation", "Celery orchestration", "Audit-scale database strategy", "Release reliability"],
    tagline: "Financial Reconciliation & ETL Platform",
    description:
      "Adapter-driven ingestion for multi-format files (Excel, CSV, PDF) with dtype enforcement, normalization and error handling, feeding secure loaders with staging tables, idempotent upserts, deduplication and balance validation. Celery/Redis orchestration keeps 10M+ transactions a day auditable and failure-aware.",
    stack: ["Django", "DRF", "Celery", "Redis", "Pandas", "SQLAlchemy", "PostgreSQL", "Docker", "AWS"],
    metrics: [
      { value: "10M+", label: "txns / day" },
      { value: "3×", label: "throughput" },
      { value: "−40%", label: "memory" },
    ],
    category: "Enterprise",
    accent: "cyan",
    featured: true,
    diagram: "reconsyde",
    demo: "reconsyde-json",
    caseStudy: {
      context:
        "The reconciliation product at BancApp ingests bank statements, ledgers and settlement files from dozens of institutions, matches them, and has to prove every decision to an auditor months later.",
      problem:
        "Ingestion read whole files into memory before validating them, so a single large statement could exhaust the worker heap. Reprocessing a failed batch risked double-counting, and audit queries against the resulting tables grew slower every month.",
      approach: [
        {
          title: "Adapter-driven ingestion",
          body: "Each source format gets an adapter that declares its columns, dtypes and normalisation rules. The engine never guesses a schema — an unexpected column fails the batch at the edge rather than corrupting a load.",
        },
        {
          title: "Chunked, streaming loads",
          body: "Files are processed in bounded chunks with dtype enforcement applied per chunk, so peak memory is a function of chunk size rather than file size.",
        },
        {
          title: "Idempotent merges",
          body: "Every chunk lands in a staging table keyed by a deterministic business key, then merges into the target with an upsert. Replaying a batch converges to the same state instead of duplicating rows.",
        },
        {
          title: "Balance validation as a gate",
          body: "Control totals are recomputed after the merge and compared against the source. A mismatch marks the run failed and leaves the target untouched.",
        },
      ],
      outcome: [
        "Tripled ingestion throughput and cut peak memory use by 40%.",
        "Reduced manual reconciliation effort by 70% at 10M+ transactions per day.",
        "Failed batches became safely replayable — no manual cleanup step.",
      ],
    },
  },
  {
    tier: "expansion",
    name: "QA Automation Platform",
    status: "Internal platform · in use",
    ownership: ["Platform architecture", "Excel → JSON test compiler", "Plugin execution engine", "Evidence and release gating"],
    tagline: "Configuration-driven black-box QA",
    description:
      "Clients onboard any web or API product with just URLs, roles and an Excel template of test cases — no source code. The platform compiles that template into a normalized JSON test model and runs it through a plugin-based engine (Playwright for UI, httpx for API, k6/Locust for performance, ZAP/sqlmap for security), producing evidence-rich reports and a release-readiness verdict.",
    stack: ["FastAPI", "Next.js", "Playwright", "PostgreSQL", "Pydantic", "Ollama", "k6", "Docker"],
    metrics: [
      { value: "166", label: "backend tests" },
      { value: "61/61", label: "browser acceptance" },
      { value: "4", label: "test engines" },
    ],
    category: "Platform",
    accent: "violet",
    featured: true,
    /** the beat this project plays in the arc */
    arc: "Analysts can run tests from a spreadsheet without access to the application’s source code.",
    diagram: "qa-platform",
    demo: "qa-terminal",
    caseStudy: {
      context:
        "QA teams onboarding a new client product were rewriting the same Playwright and API scaffolding every time, and the resulting suites were unreadable to the analysts who actually owned the test cases.",
      problem:
        "Test intent lived in Excel; test execution lived in code. The two drifted constantly, and nobody could answer 'is this release ready?' without reading a CI log.",
      approach: [
        {
          title: "Excel as the source of truth",
          body: "A parser compiles the client's test template into a normalised JSON test model — steps, roles, data, assertions — validated by Pydantic before anything runs.",
        },
        {
          title: "Plugin execution engine",
          body: "One model, four executors: Playwright for UI, httpx for API, k6/Locust for load, ZAP and sqlmap for security. Adding an engine does not change the model.",
        },
        {
          title: "Evidence, not logs",
          body: "Every step captures sanitised evidence — screenshots, request/response pairs, timings — attached to the case that produced it.",
        },
        {
          title: "Human-reviewed LLM drafting",
          body: "A local Ollama model drafts test steps from a page or endpoint, but a human approves before anything enters the model. The LLM never writes directly into an executable suite.",
        },
      ],
      outcome: [
        "166 backend tests and a 61/61 browser acceptance flow.",
        "New client products onboard with URLs, roles and a spreadsheet — no code.",
        "Release readiness is a verdict with evidence behind it, not a log to interpret.",
      ],
    },
  },
  {
    tier: "expansion",
    name: "Autonomous Dev Pipeline",
    status: "Prototype · applied AI",
    ownership: ["Graph design", "Agent contracts", "File-ownership protection", "Self-healing fix loop"],
    tagline: "Multi-agent software factory",
    description:
      "Turns a natural-language product description into a generated Django + React application. Eight specialized agents — planner, task splitter, backend, frontend, scaffold, testing, fixing and documentation — are orchestrated through LangGraph with confidence routing, plan validation, cross-agent file-ownership protection, self-healing fix loops, ChromaDB project memory and Git checkpoints.",
    stack: ["LangGraph", "LangChain", "ChromaDB", "Python", "Django", "React"],
    metrics: [
      { value: "8", label: "agent roles" },
      { value: "RAG", label: "project memory" },
      { value: "Git", label: "checkpointed runs" },
    ],
    category: "AI",
    accent: "fuchsia",
    featured: true,
    arc: "I’m testing how far a written product brief can take us towards a working application.",
    diagram: "agents",
    caseStudy: {
      context:
        "An experiment in how far a multi-agent system can go from a product sentence to a running application before a human has to intervene.",
      problem:
        "Naive agent chains overwrite each other's files, loop forever on a bad plan, and lose all context between runs. Failure is silent — you get plausible code that does not import.",
      approach: [
        {
          title: "Confidence routing",
          body: "The planner emits a confidence score. Below 0.80 the graph re-plans; after three retries it routes to an escalation node rather than burning tokens.",
        },
        {
          title: "File-ownership protection",
          body: "Each agent declares the files it owns. The FileManager rejects writes outside that set, so the frontend agent cannot clobber the backend's serializers.",
        },
        {
          title: "Self-healing fix loops",
          body: "Generated files are syntax-validated and executed. Failures route to a fix agent with the traceback in context, bounded by a retry budget.",
        },
        {
          title: "RAG project memory",
          body: "ChromaDB stores prior project context and injects it before each planner call, so runs compound instead of starting cold.",
        },
      ],
      outcome: [
        "Eight agent roles coordinated through a single LangGraph state machine.",
        "Every run is a timestamped, Git-checkpointed output directory with a full audit trail.",
        "Escalation is an explicit node — the system stops rather than shipping nonsense.",
      ],
    },
  },
  {
    tier: "more",
    name: "AuditReady HRMS",
    status: "Product build · private repository",
    tagline: "Payroll-first HRMS for regulated fintech",
    description:
      "Tenant-scoped modular monolith implementing payroll state machines, maker-checker approvals, PF/ESI/PT/TDS traces, RBAC, immutable audit logs, document workflows and SLA automation — built so every payroll figure can be traced back to the rule that produced it.",
    stack: ["Django", "DRF", "PostgreSQL", "Redis", "Celery", "Next.js"],
    metrics: [
      { value: "134", label: "passing tests" },
      { value: "Multi", label: "tenant scoped" },
      { value: "4", label: "statutory traces" },
    ],
    category: "Product",
    accent: "emerald",
    diagram: "hrms",
    caseStudy: {
      context:
        "Payroll for regulated fintech teams, where an auditor can ask why a specific deduction on a specific payslip has the value it does — and expects a traceable answer.",
      problem:
        "Most HRMS payroll engines compute a number and store it. When the statutory rule changes mid-year, historical payslips silently become unexplainable.",
      approach: [
        {
          title: "Payroll as a state machine",
          body: "A cycle moves through explicit states — draft, computed, approved, disbursed, locked — and every transition is recorded with actor and timestamp.",
        },
        {
          title: "Maker-checker on every mutation",
          body: "The person who prepares a change cannot approve it. Requests carry a payload and an approval trail, and only an approved request touches payroll data.",
        },
        {
          title: "Statutory traces",
          body: "PF, ESI, PT and TDS each store the inputs and the rule version used, so a figure can be re-derived years later.",
        },
        {
          title: "Tenant scoping at the boundary",
          body: "An X-Tenant context is validated against the authenticated user before any query runs — isolation is enforced at the edge, not by convention in each view.",
        },
      ],
      outcome: [
        "134 passing backend tests across payroll, approvals and audit paths.",
        "Every payroll figure is reproducible from stored inputs and rule versions.",
        "SLA automation and document workflows share the same audit substrate.",
      ],
    },
  },
  {
    tier: "more",
    name: "LeadOS",
    status: "Product build · private repository",
    tagline: "Evidence-led business intelligence",
    description:
      "Discovers local businesses across overlapping geographic cells, applies an exact Haversine radius check, audits each listed homepage and produces an evidence-led opportunity report. Resumable collection, multi-key deduplication, scoring, verification and audit workflows keep every claim traceable to an observation.",
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "Next.js"],
    metrics: [
      { value: "11,921", label: "observations" },
      { value: "3,158", label: "deduplicated" },
      { value: "100km", label: "exact radius" },
    ],
    category: "Product",
    accent: "amber",
    diagram: "leados",
    demo: "leados-json",
    caseStudy: {
      context:
        "A territory-scale lead system that finds local businesses with a fixable digital gap, and refuses to make a claim it cannot show evidence for.",
      problem:
        "Grid-based geographic collection returns the same business many times under slightly different names, and a naive radius filter silently includes businesses outside the target territory.",
      approach: [
        {
          title: "Overlapping cells, exact final filter",
          body: "Collection sweeps overlapping cells for coverage, then a single exact Haversine check against the territory centre decides what stays. 11,921 observations became 3,158 businesses, of which 2,981 survived the radius test.",
        },
        {
          title: "Multi-key deduplication",
          body: "Records merge on a cascade of keys — place id, normalised name plus coordinates, phone, domain — so a business listed three ways collapses to one record with its observation history intact.",
        },
        {
          title: "Resumable collection",
          body: "Every cell's progress is checkpointed, so a run that dies at cell 400 of 900 resumes rather than restarting.",
        },
        {
          title: "Evidence-led scoring",
          body: "A higher score means stronger evidence of a fixable digital gap — never a claim about the business's quality or willingness to buy. Each score component links back to the observation that produced it.",
        },
      ],
      outcome: [
        "11,921 raw observations reduced to 3,158 deduplicated businesses.",
        "2,981 retained within an exact 100 km radius.",
        "Every score component traces back to a stored, timestamped observation.",
      ],
    },
  },
  {
    tier: "more",
    name: "TradeSage AI",
    status: "Prototype · paper trading",
    tagline: "AI-assisted paper-trading workflow",
    description:
      "End-to-end trade lifecycle combining EMA/RSI technical signals with FinBERT news sentiment, candidate ranking, adaptive rules, SL/TP automation, risk limits, journaling and Telegram controls — every recommendation passing a quality gate before it reaches the trader.",
    stack: ["FastAPI", "FinBERT", "PostgreSQL", "Supabase", "Next.js", "React"],
    metrics: [
      { value: "EMA/RSI", label: "signal engine" },
      { value: "FinBERT", label: "sentiment" },
      { value: "SL/TP", label: "risk automation" },
    ],
    category: "AI",
    accent: "rose",
    diagram: "tradesage",
    caseStudy: {
      context:
        "A paper-trading system built to test whether combining technical signals with news sentiment produces recommendations worth acting on — with the emphasis on auditability, not returns.",
      problem:
        "A model that emits a buy signal is easy. A system you can trust needs every recommendation to carry its reasoning, its risk envelope and a record of what actually happened afterwards.",
      approach: [
        {
          title: "Two independent signal sources",
          body: "EMA/RSI technical indicators and FinBERT sentiment over market news are computed separately, then combined at ranking time so either can be inspected alone.",
        },
        {
          title: "A quality gate before the trader sees anything",
          body: "Candidates that fail the recommendation-quality gate are dropped rather than shown with a low confidence badge.",
        },
        {
          title: "Risk as automation, not discipline",
          body: "Stop-loss and take-profit levels are attached at recommendation time and enforced by the lifecycle service, with position and exposure limits above them.",
        },
        {
          title: "Journal everything",
          body: "Every recommendation, fill and exit is journaled, so the strategy can be evaluated against what it actually did.",
        },
      ],
      outcome: [
        "One end-to-end paper-trading workflow from signal to journaled exit.",
        "Telegram controls for review and intervention without a desktop session.",
        "Every recommendation carries its reasoning and its risk envelope.",
      ],
    },
  },
  {
    tier: "more",
    name: "DevSecOps Pipeline",
    status: "Production · internal tooling",
    tagline: "Single gated CI/CD security lane",
    description:
      "Consolidated dependency extraction, static analysis, container scanning and compliance reporting into one Jenkins pipeline with fail-on-critical release gates, Azure ACR publishing and post-deployment verification.",
    stack: ["Jenkins", "Docker", "SonarQube", "Semgrep", "Gitleaks", "Trivy", "Checkov", "OWASP"],
    metrics: [
      { value: "−80%", label: "audit effort" },
      { value: "7", label: "scanners gated" },
      { value: "0", label: "critical shipped" },
    ],
    category: "Platform",
    accent: "sky",
    diagram: "devsecops",
    caseStudy: {
      context:
        "Security audits before each release were a manual exercise: run the scanners, collect the output, write the report, argue about what counts as critical.",
      problem:
        "Scanners ran in different places at different times against different artefacts, so audit evidence had to be reassembled by hand every cycle.",
      approach: [
        {
          title: "One pipeline, one artefact",
          body: "Dependency extraction, SAST, secret scanning, container and IaC scanning all run in a single Jenkins pipeline against the exact image that will ship.",
        },
        {
          title: "Fail-on-critical gates",
          body: "The pipeline stops on a critical finding instead of publishing a report nobody reads. Waivers are explicit, reviewed and expiring.",
        },
        {
          title: "Evidence generated, not collected",
          body: "Consolidated HTML and Excel reports are pipeline output, so the audit bundle exists the moment the build finishes.",
        },
      ],
      outcome: [
        "Manual security-audit effort reduced by 80%.",
        "Seven scanners gated on a single artefact before registry publish.",
        "Post-deployment verification closes the loop after the image ships.",
      ],
    },
  },
  {
    tier: "lab",
    name: "AI Backend Roadmap Tracker",
    status: "Personal build",
    tagline: "150-day gated learning system",
    description:
      "A self-built preparation platform with a day-unlock roadmap, 366 answered interview questions across 28 sections, a JD analyzer, and a LeetCode-style Code Lab running Python in WASM via Pyodide with visible and hidden test cases across 99 problems.",
    stack: ["React", "TypeScript", "Framer Motion", "Pyodide", "Vite"],
    metrics: [
      { value: "150", label: "gated days" },
      { value: "366", label: "Q&A answered" },
      { value: "99", label: "code problems" },
    ],
    category: "Product",
    accent: "indigo",
    demo: "roadmap-terminal",
    caseStudy: {
      context:
        "A personal preparation system that became a real product — 13 views, nine themes, and a Python compiler that runs entirely in the browser.",
      problem:
        "Study tools either track progress without teaching, or teach without proving you can execute. Neither survives contact with an actual interview.",
      approach: [
        {
          title: "Gated progression",
          body: "A day unlocks only when its theory is checked and an assignment is submitted, so the roadmap cannot be skimmed.",
        },
        {
          title: "Python in the browser",
          body: "Pyodide runs CPython compiled to WebAssembly inside a sandboxed web worker, giving Run/Submit semantics with visible and hidden test cases and no backend.",
        },
        {
          title: "Durable local state",
          body: "Progress persists to localStorage with a debounced writer and an on-close flush, plus JSON export and import for backup.",
        },
      ],
      outcome: [
        "99 Code Lab problems across 26 topics with hidden-test verdicts.",
        "366 interview questions answered across 28 sections in four priority tiers.",
        "Fully offline-capable — no server, no account, no data leaving the browser.",
      ],
    },
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  file: string;
  featured?: boolean;
  note?: string;
};

export const certifications: Certification[] = [
  {
    title: "IBM RAG and Agentic AI",
    issuer: "IBM · Coursera",
    date: "May 2026",
    credentialId: "R9W0JVDWR9WS",
    file: "/certificates/Coursera_R9W0JVDWR9WS.pdf",
    featured: true,
    note: "Professional Certificate · 8-course specialization",
  },
  {
    title: "Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI",
    issuer: "IBM · Coursera",
    date: "May 2026",
    credentialId: "ST1ZKPNDGCJJ",
    file: "/certificates/Coursera_ST1ZKPNDGCJJ.pdf",
  },
  {
    title: "Agentic AI with LangChain and LangGraph",
    issuer: "IBM · Coursera",
    date: "May 2026",
    credentialId: "OU4KKEJ7VDOI",
    file: "/certificates/Coursera_OU4KKEJ7VDOI.pdf",
  },
  {
    title: "Fundamentals of Building AI Agents",
    issuer: "IBM · Coursera",
    date: "May 2026",
    credentialId: "Y8J4THDO89WS",
    file: "/certificates/Coursera_Y8J4THDO89WS.pdf",
  },
  {
    title: "Build Multimodal Generative AI Applications",
    issuer: "IBM · Coursera",
    date: "Apr 2026",
    credentialId: "CTH5D9XNX0EW",
    file: "/certificates/Coursera_CTH5D9XNX0EW.pdf",
  },
  {
    title: "Advanced RAG with Vector Databases and Retrievers",
    issuer: "IBM · Coursera",
    date: "Apr 2026",
    credentialId: "DZO6L9FCCWF2",
    file: "/certificates/Coursera_DZO6L9FCCWF2.pdf",
  },
  {
    title: "Vector Databases for RAG: An Introduction",
    issuer: "IBM · Coursera",
    date: "Apr 2026",
    credentialId: "5YHOZYEEXTJ0",
    file: "/certificates/Coursera_5YHOZYEEXTJ0.pdf",
  },
  {
    title: "Build RAG Applications: Get Started",
    issuer: "IBM · Coursera",
    date: "Apr 2026",
    credentialId: "JWCFLJK9PEVB",
    file: "/certificates/Coursera_JWCFLJK9PEVB.pdf",
  },
  {
    title: "Develop Generative AI Applications: Get Started",
    issuer: "IBM · Coursera",
    date: "Mar 2026",
    credentialId: "EBU3I5T2WWEW",
    file: "/certificates/Coursera_EBU3I5T2WWEW.pdf",
  },
];

export const alsoCompleted = [
  "Programming for Data Science with Python — Coursera",
  "Data Analysis & Visualization Foundations — Coursera",
  "Excel: Basics & Advanced — Coursera",
];


/* -------------------------------------------------------------------------- */
/*  Articles & case studies                                                    */
/* -------------------------------------------------------------------------- */

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  readingTime: string;
  date: string;
  tags: string[];
  accent: string;
  summary: string;
  /** rendered as sections inside the reader modal */
  body: { heading: string; paragraphs: string[]; code?: { lang: string; source: string } }[];
};

export const articles: Article[] = [
  {
    slug: "brin-first-60m-row-audit-trails",
    title: "BRIN-First: Keeping 60M-Row Audit Trails Inside a 7-Second Budget",
    kicker: "PostgreSQL · indexing",
    readingTime: "6 min",
    date: "July 2026",
    tags: ["PostgreSQL", "BRIN", "Query planning", "Django"],
    accent: "cyan",
    summary:
      "We built table partitioning for our heaviest audit tables, measured it, and then deleted it. Here is what actually held 50–60M rows inside a cold-response budget — and the two predicate bugs that were quietly disabling every index we had.",
    body: [
      {
        heading: "The shape of the problem",
        paragraphs: [
          "The Audit Trail in our reconciliation product is the screen an auditor opens when they want to know what happened to a transaction. It reads dynamic per-adapter tables that grow with every processing run, and the heaviest of them were heading toward 50–60 million rows.",
          "Filtered reads on those tables were the complaint. A single filter combination could take over two minutes cold. The obvious answer — partition the table by date — is also the most expensive answer, because partitioning a table with existing primary keys and unique constraints is a migration, not a tuning change.",
        ],
      },
      {
        heading: "We built partitioning first, and then removed it",
        paragraphs: [
          "I wrote a planner that inspected heavy tables, detected the transaction-date column from adapter configuration, classified tables by row count and size, generated partition DDL, and executed it through a guarded shadow-table workflow. It worked.",
          "It also required a constraint-usage audit per table and an ongoing lifecycle solution for creating and retiring partitions. For a table that a cheaper tier could serve inside the target response time, that is a lot of permanent operational surface to take on.",
          "So we measured the cheaper tier first — and then deleted the partitioning implementation entirely. Row count alone stopped being a trigger for partitioning. The trigger became: tuned queries still miss the cold-response target, or retention forces it.",
        ],
      },
      {
        heading: "The index tier that actually held",
        paragraphs: [
          "The strategy that replaced it is deliberately boring. Existing primary-key and unique B-tree indexes stay. A B-tree on the transaction date carries keyset pagination. A BRIN index on the mapped date column — falling back to the upload date, then the reconciliation date — covers broad window scans. Selective B-tree or trigram indexes get added only where measured filter usage justifies them.",
          "BRIN is the interesting one. It stores a summary per block range rather than an entry per row, so it is tiny and cheap to maintain on an append-heavy table, and it is very good at exactly what an audit trail does: scan a broad, roughly chronological date window. It is useless for a random-access lookup, which is why the B-trees stay.",
          "Creation is dry-run first. The command prints the DDL it would run and requires an explicit flag to execute, because CREATE INDEX on a 60M-row table is not something you want to discover in a deploy log.",
        ],
        code: {
          lang: "sql",
          source: `CREATE INDEX CONCURRENTLY IF NOT EXISTS\n  ix_brin_audit_txn_date\nON audit_table\nUSING brin (transaction_date)\nWITH (pages_per_range = 128, autosummarize = on);`,
        },
      },
      {
        heading: "Two predicates that were disabling every index",
        paragraphs: [
          "None of the above matters if the query cannot use an index, and we had two places where it could not.",
          "The first: text equality filters were wrapping the column in TRIM. A predicate like TRIM(\"BA_CONTRACT\") = %s cannot use a plain B-tree on that column, so the planner fell back to a sequential scan on a table with tens of millions of rows. The fix was to strip the user-supplied value before binding it and leave the column untouched.",
          "The second: search filters used CAST(col AS TEXT) ILIKE. The cast blocks index access outright. Rewriting it as col::text ILIKE lets a pg_trgm GIN index participate.",
          "Neither was visible in code review. Both were obvious in EXPLAIN (ANALYZE, BUFFERS), which is now the price of admission for any change to a heavy query path.",
        ],
      },
      {
        heading: "Bounding the worst case",
        paragraphs: [
          "Tuning reduces the common case. It does not eliminate the pathological one, so the API stopped waiting indefinitely for it.",
          "Live distinct queries run under a configurable five-second budget and return an actionable 503 rather than holding a connection open. Exact counts stay primary, but a cold COUNT that exceeds five seconds returns the planner's estimate with an explicit recordsTotalEstimated flag in the payload, while the page rows are still queried normally. The user gets their data; the number above it is honestly labelled as an estimate.",
        ],
      },
      {
        heading: "What it measured",
        paragraphs: [
          "Replaying the reported filter, the filter-building path dropped from 138.0 seconds to 0.17 seconds cold. The full data request replayed at roughly 0.56 seconds cold and 0.04 seconds from a warm cache, before HTTP middleware overhead.",
          "On the heaviest table, a cold read went from 10.15 seconds to 5.62 seconds, with the repeated cache hit at roughly 6 milliseconds.",
          "The lesson I keep: the expensive structural change was not the one that paid. Fixing two predicates and adding an index type that suits the access pattern did more than partitioning would have, and left nothing new to operate.",
        ],
      },
    ],
  },
  {
    slug: "token-guarded-cache-invalidation",
    title: "Token-Guarded Invalidation: When Idempotent Isn't Enough",
    kicker: "Celery · concurrency",
    readingTime: "5 min",
    date: "April 2026",
    tags: ["Celery", "Redis", "Django", "Concurrency"],
    accent: "violet",
    summary:
      "Four independent triggers, one shared cache, and async refresh tasks that can finish out of order. Retry-safety was not the property we needed — write-ordering was.",
    body: [
      {
        heading: "A cache with four owners",
        paragraphs: [
          "The Audit Trail caches filter combinations in Redis, keyed by table plus a hash of the filter set, shared across all users. That sharing is the whole point: one analyst's expensive filter warms it for everyone.",
          "Four separate things can invalidate it. A processing run completes. A rollback succeeds. A maker-checker request is approved. A connection configuration is saved. These are independent code paths owned by different parts of the product, and they can fire within milliseconds of each other.",
        ],
      },
      {
        heading: "The bug that retries cannot fix",
        paragraphs: [
          "The first design was the obvious one: on trigger, invalidate the keys and queue a Celery task to rebuild the summary. Every task was idempotent in the usual sense — running it twice produced the same result as running it once.",
          "That is not the property that matters when two tasks race. Trigger A fires, queues a rebuild. Trigger B fires 200 milliseconds later with newer data, queues another. Task B is fast and publishes. Task A was stuck behind a slow query, finishes second, and publishes its older snapshot over the newer one. Both tasks were idempotent. The result was still stale.",
          "Idempotent means safe to retry. What we needed was safe to retry out of order.",
        ],
      },
      {
        heading: "The refresh token",
        paragraphs: [
          "The fix is small. Each trigger synchronously marks the cached metadata pending and stamps it with a unique refresh token, then queues the task carrying that token. When a task finishes, it may only publish a ready state if the token it carries is still the current one.",
          "Task A finishes second, compares its token against the current token, finds it superseded, and discards its result. An older or partially failed task can no longer overwrite a newer trigger.",
          "The same guard makes failure harmless. If the queue is down or the task dies, the cached metadata is simply still pending — so the request path performs the live lookup, persists the result and continues with the unchanged response contract. Queue failure never blocks the business operation.",
        ],
        code: {
          lang: "python",
          source: `def publish(table, token, payload):\n    """Only the task carrying the current token may publish."""\n    with transaction.atomic():\n        row = Summary.objects.select_for_update().get(table=table)\n        if row.refresh_token != token:\n            # a newer trigger superseded this run — drop the result\n            return False\n        row.payload = payload\n        row.state = "ready"\n        row.save(update_fields=["payload", "state"])\n    return True`,
        },
      },
      {
        heading: "Three smaller traps in the same area",
        paragraphs: [
          "Invalidating before commit. Firing invalidation inside a transaction means a concurrent reader can repopulate the cache from data the transaction is about to change. Every invalidation now routes through a shared helper that can defer to transaction.on_commit.",
          "Signals that do not fire. Django's post_save does not run for QuerySet.update(). Several rollback paths used exactly that, so those code paths dispatch the refresh explicitly rather than relying on a signal that was never going to arrive.",
          "Cache poisoning by empty result. An approximate sampling path occasionally returned zero rows, and that empty list was cached as if it were the answer. Two rules fixed it: never cache an empty result, and treat a cached-but-empty entry as a miss so the warm job re-warms it instead of skipping it as present.",
        ],
      },
      {
        heading: "What I would keep",
        paragraphs: [
          "Version-gate derived state. A single table-version counter that every derived key checks means one bump invalidates everything downstream, without enumerating keys.",
          "Make staleness observable. Pending, ready and failed are distinct states with timestamps, so 'the dropdown is wrong' becomes a question you can answer from a database row rather than a guess.",
          "Warm on a schedule, but let the request path win. A nightly warm job covers the common combinations; the live path never depends on it having run.",
        ],
      },
    ],
  },
  {
    slug: "idempotent-ingestion-without-blowing-the-heap",
    title: "Idempotent Ingestion Without Blowing the Heap",
    kicker: "ETL · Python",
    readingTime: "5 min",
    date: "March 2026",
    tags: ["Pandas", "Celery", "PostgreSQL", "ETL"],
    accent: "fuchsia",
    summary:
      "Multi-format financial files, workers with a fixed memory budget, and a hard requirement that replaying a failed batch must not double-count anything. The design that tripled throughput while cutting memory 40%.",
    body: [
      {
        heading: "Two constraints that pull against each other",
        paragraphs: [
          "Reconciliation ingests bank statements, ledgers and settlement files as Excel, CSV and PDF, from institutions that each have their own idea of what a date looks like. Volume is 10M+ transactions a day.",
          "The first constraint is memory: workers have a fixed budget and file sizes are not bounded by anything we control. The second is correctness: a batch that fails halfway must be safely replayable, because the alternative is an operator manually deleting rows from a financial table.",
          "Reading a whole file to validate it comprehensively is the natural way to satisfy the second. It is also the fastest way to violate the first.",
        ],
      },
      {
        heading: "Adapters that declare, not detect",
        paragraphs: [
          "Every source format has an adapter that declares its columns, their dtypes, and the normalisation rules that apply. Nothing is inferred at load time.",
          "This sounds like extra work per client and it is, but it converts an entire class of silent corruption into a loud failure. A column that arrives with an unexpected type fails the batch at the edge, before anything is written, with a message that names the column. The alternative — pandas quietly inferring object dtype and a downstream join producing zero matches — is a bug you find in a reconciliation report three days later.",
        ],
      },
      {
        heading: "Chunking makes memory a function of the chunk",
        paragraphs: [
          "Files are processed in bounded chunks. Dtype enforcement, normalisation, filtering and error collection all happen per chunk, so peak memory is a function of chunk size rather than file size. A 400MB statement and a 4MB one have the same memory profile.",
          "This is also what made parallelism safe. Chunks are independent units of work, so Celery can distribute them across workers without any worker needing the whole file.",
        ],
      },
      {
        heading: "Staging tables and deterministic keys",
        paragraphs: [
          "Chunks do not write to the target table. They write to a staging table keyed by a deterministic business key derived from the source record — not a surrogate id, not a row number.",
          "The merge from staging into the target is an upsert on that key. Replaying a batch re-derives the same keys, so the upsert converges to the same state instead of appending duplicates. Deduplication happens on the key too, which handles the common case of a source file legitimately containing the same transaction twice.",
          "This is the whole reason replay is safe. Idempotency is not a property you add afterwards; it comes from having a key that a record can be recomputed into.",
        ],
        code: {
          lang: "python",
          source: `for chunk in read_chunks(path, adapter, size=CHUNK_ROWS):\n    frame = adapter.enforce_dtypes(chunk)      # fail loudly, at the edge\n    frame = adapter.normalise(frame)\n    frame["business_key"] = adapter.business_key(frame)\n    stage(frame)                                # bounded memory per chunk\n\nmerge_staging_into_target(batch_id)             # upsert on business_key\nassert_control_totals(batch_id)                 # gate before commit`,
        },
      },
      {
        heading: "Balance validation as a gate, not a report",
        paragraphs: [
          "After the merge, control totals are recomputed from the loaded data and compared against the source's own totals. A mismatch marks the run failed and leaves the target untouched.",
          "Making this a gate rather than a report is the difference between catching a bad load in the pipeline and catching it in a client's reconciliation summary. It costs one aggregate query per batch.",
        ],
      },
      {
        heading: "Results",
        paragraphs: [
          "Throughput tripled and peak memory dropped by 40%. Manual reconciliation effort fell by 70% across the workflows this feeds.",
          "The number I care about more is the one that is hard to measure: failed batches stopped requiring a human to clean up after them. Replay became the recovery procedure, which means recovery is something the on-call engineer can do at 3am without a runbook argument.",
        ],
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Peer feedback                                                              */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** optional LinkedIn / recommendation permalink so the quote is verifiable */
  source?: string;
};

/**
 * INTENTIONALLY EMPTY — the Testimonials section hides itself until this array
 * has entries, so nothing ships until real people have actually said it.
 *
 * Paste real quotes here (LinkedIn recommendations are the easiest source, and
 * `source` lets a recruiter verify one in a click):
 *
 *   {
 *     quote: "…",
 *     name: "…",
 *     role: "CTO",
 *     company: "BancApp Automation Pvt Ltd",
 *     source: "https://www.linkedin.com/in/…/details/recommendations/",
 *   },
 */
export const testimonials: Testimonial[] = [];

export const education = [
  {
    degree: "M.Sc. Computer Science",
    school: "Barkatullah University",
    period: "2019 — 2021",
  },
  {
    degree: "B.Sc. Information Technology",
    school: "Career College",
    period: "2015 — 2018",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Impact", href: "#impact" },
  { label: "Experience", href: "#experience" },
  { label: "ReconSyde", href: "#flagship" },
  { label: "Projects", href: "#systems" },
  { label: "Notes", href: "#writing" },
  { label: "Toolkit", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
