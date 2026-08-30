export const profile = {
  name: "Keshav Sharma",
  firstName: "Keshav",
  lastName: "Sharma",
  title: "Python Backend / AI Engineer",
  subtitle: "Technical Lead · Full-Stack Delivery",
  roles: [
    "Python Backend Engineer",
    "AI / GenAI Engineer",
    "Technical Lead",
    "DevSecOps Practitioner",
    "Full-Stack Builder",
  ],
  location: "Gurgaon, India",
  openTo: "Open to Pune, Indore & Remote",
  email: "keshav4118@gmail.com",
  phone: "+91 79744 65705",
  phoneHref: "+917974465705",
  linkedin: "https://www.linkedin.com/in/keshav-sharma-4327931b0/",
  github: "https://github.com/keshav4118",
  resume: "/Keshav_Sharma_Resume.pdf",
  summary:
    "Python Backend / AI Engineer and Technical Lead with 5 years of experience delivering Django/DRF, FastAPI, ETL, PostgreSQL, Redis, Celery, Docker and CI/CD systems. I led a team of 6 engineers, supported reconciliation at 10M+ transactions per day, tripled ETL throughput and cut manual reconciliation effort by 70%.",
  summary2:
    "Recently I have extended into applied GenAI — building production-oriented agent systems with LangChain, LangGraph, RAG and local LLMs, always with the same instinct that shaped my backend work: make it measurable, make it auditable, and prove it with tests.",
};

export const stats = [
  { value: 5, suffix: "+", label: "Years building backends" },
  { value: 10, suffix: "M+", label: "Transactions reconciled / day" },
  { value: 6, suffix: "", label: "Engineers led as Tech Lead" },
  { value: 80, suffix: "%", label: "Security-audit effort removed" },
];

export const highlights = [
  "Tripled ETL throughput while cutting memory use 40%",
  "Reduced manual reconciliation effort by 70%",
  "Prepared Audit Trail ops for 50–60M-row tables",
  "Decomposed a Django monolith into 15+ domain apps",
  "181 Django tests + Playwright & k6 release gates",
  "IBM RAG and Agentic AI Professional Certificate",
];

export type SkillGroup = {
  title: string;
  icon: string;
  accent: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Engineering",
    icon: "server",
    accent: "cyan",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST API design",
      "SQLAlchemy",
      "Pydantic",
      "Celery",
      "Pytest",
      "Microservices",
    ],
  },
  {
    title: "Data & Scale",
    icon: "database",
    accent: "violet",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Pandas",
      "ETL pipelines",
      "Schema validation",
      "Idempotent merges",
      "Caching",
      "B-tree / BRIN indexes",
      "Query optimization",
    ],
  },
  {
    title: "AI Engineering",
    icon: "sparkles",
    accent: "fuchsia",
    skills: [
      "LangChain",
      "LangGraph",
      "RAG",
      "ChromaDB",
      "Ollama / local LLMs",
      "Multi-agent orchestration",
      "Structured output",
      "Human-in-the-loop",
      "Prompt design",
      "FinBERT",
    ],
  },
  {
    title: "Cloud & DevSecOps",
    icon: "shield",
    accent: "emerald",
    skills: [
      "Docker",
      "Jenkins",
      "GitHub Actions",
      "AWS (EC2, S3, IAM, Secrets Manager)",
      "Azure ACR",
      "Linux",
      "SonarQube",
      "Semgrep",
      "Trivy",
      "Gitleaks",
      "Checkov",
    ],
  },
  {
    title: "Frontend & Quality",
    icon: "layers",
    accent: "amber",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "Playwright",
      "Cypress",
      "k6",
      "Locust",
      "API / UI automation",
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
    period: "Jan 2023 — Present",
    current: true,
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

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  category: "Enterprise" | "AI" | "Platform" | "Product";
  accent: string;
  link?: string;
  linkLabel?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "ReconSyde",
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
  },
  {
    name: "QA Automation Platform",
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
  },
  {
    name: "Autonomous Dev Pipeline",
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
  },
  {
    name: "AuditReady HRMS",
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
    link: "https://github.com/keshav4118/HRMS_System",
    linkLabel: "GitHub",
  },
  {
    name: "LeadOS",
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
  },
  {
    name: "TradeSage AI",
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
  },
  {
    name: "DevSecOps Pipeline",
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
  },
  {
    name: "AI Backend Roadmap Tracker",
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
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
