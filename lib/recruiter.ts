import { PROFILE_LINKS } from "./links";

export interface RecruiterProfile {
  name: string;
  headline: string;
  targetRoles: string[];
  availability: string;
  workStatus: string;
  location: string;
  relocation: string;
  education: {
    degree: string;
    college: string;
    period: string;
    cgpa: string;
    standing: string;
  };
  internships: Array<{
    company: string;
    role: string;
    period: string;
    impact: string;
  }>;
  pypiPackages: Array<{
    name: string;
    version: string;
    summary: string;
  }>;
  keyDifferentiators: string[];
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    pypi: string;
    portfolio: string;
    resumeUrl: string;
  };
}

export const RECRUITER_DATA: RecruiterProfile = {
  name: "Livesh L",
  headline: "AI Systems Engineer · Production LLM Applications & AI Security",
  targetRoles: [
    "AI Systems Engineer",
    "LLM Applications Engineer",
    "Applied Machine Learning Engineer",
    "Backend AI / Python Engineer",
  ],
  availability: "Available for Full-Time Roles & Co-Op Internships (Immediate / 2026–2027)",
  workStatus: "Authorized to work in India · Open to global remote & relocation sponsorship",
  location: "Chennai, Tamil Nadu, India",
  relocation: "Open to Relocate (Bangalore, Hyderabad, Pune, Mumbai, NCR, Remote worldwide)",
  education: {
    degree: "B.Tech in Artificial Intelligence & Data Science",
    college: "Prathyusha Engineering College",
    period: "2023 – Expected May 2027",
    cgpa: "8.53 / 10 CGPA",
    standing: "Zero active backlogs · Top Academic Standing",
  },
  internships: [
    {
      company: "Chargebee",
      role: "AI Intern",
      period: "Feb 2026 – Aug 2026",
      impact:
        "Built Leviathan anti-greenwashing compliance audit system using scikit-learn ensemble (Random Forest, Gradient Boosting, Ridge) with 0.88 R² durability score. Integrated Gemini semantic reasoning for ISO 14021 compliance auditing.",
    },
    {
      company: "XARC",
      role: "XR Developer",
      period: "May 2026 – Aug 2026",
      impact:
        "Built the XARC Nexus Aggregator desktop client with React, TypeScript, and Electron. Integrated Unity Addressables & AWS S3 dynamic asset streaming with SHA-256 checksum rollbacks.",
    },
    {
      company: "Femtosoft Technologies",
      role: "Machine Learning Intern",
      period: "Jul 2025 – Aug 2025",
      impact:
        "Engineered end-to-end ML data pipelines, exploratory data analysis, feature selection, and supervised classification/regression models with scikit-learn.",
    },
    {
      company: "Cognifyz Technologies",
      role: "Power BI Intern",
      period: "Sep 2024 – Oct 2024",
      impact:
        "Formulated complex DAX measures and automated Power Query ETL pipelines for executive KPI dashboards.",
    },
  ],
  pypiPackages: [
    {
      name: "llmfirewall-core",
      version: "v1.1.0",
      summary: "In-process zero-network prompt injection & PII defense firewall (~0.02ms latency).",
    },
    {
      name: "aireliability",
      version: "v1.4.0",
      summary: "Deterministic assertion suite & CLI for agent reliability and step sequence validation.",
    },
    {
      name: "aegis-resilience",
      version: "v0.1.0",
      summary: "Autonomous incident isolation and fail-closed telemetry recovery framework.",
    },
    {
      name: "logicfalcon",
      version: "v0.1.2",
      summary: "Dynamic agent workflow orchestration and logical branching engine.",
    },
  ],
  keyDifferentiators: [
    "Production Systems Mindset: Focuses on latency (<30ms), cost ($0 external cloud gate), and deterministic testing rather than toy wrappers.",
    "Open Source Author: 4 published Python wheels on PyPI backed by 1,392 automated test assertions.",
    "Dual Breadth: Deep backend/AI (PyTorch, pgvector, FastAPI, scikit-learn) paired with modern UI/XR (Next.js 15, Three.js, Unity).",
    "Verified Track Record: Industry internships at Chargebee & XARC, IIT Madras Elite Python certification.",
  ],
  contact: {
    email: PROFILE_LINKS.email,
    phone: PROFILE_LINKS.phone,
    github: PROFILE_LINKS.github,
    linkedin: PROFILE_LINKS.linkedin,
    pypi: PROFILE_LINKS.pypi,
    portfolio: "https://github.com/Livesh-L-28/my_portfolio",
    resumeUrl: PROFILE_LINKS.resumePdf,
  },
};

export const ATS_PLAIN_TEXT_RESUME = `LIVESH L
AI Systems Engineer · Production LLM Applications & Security
Email: ${PROFILE_LINKS.email} | Phone: ${PROFILE_LINKS.phone}
Location: Chennai, India (Open to Relocate / Remote)
LinkedIn: ${PROFILE_LINKS.linkedin} | GitHub: ${PROFILE_LINKS.github} | PyPI: ${PROFILE_LINKS.pypi}

============================================================
EXECUTIVE SUMMARY
============================================================
AI Developer & Systems Engineer specializing in production-grade LLM applications, hybrid RAG systems (pgvector + BM25 Reciprocal Rank Fusion), in-process AI security firewalls, and deterministic agent reliability testing. Author of 4 published PyPI packages backed by 1,392 automated test assertions. Completed industry AI & software internships at Chargebee and XARC.

============================================================
TARGET ROLES
============================================================
• AI Systems Engineer / LLM Engineer
• Applied Machine Learning Engineer
• Backend AI / Python Engineer
• Full-Stack AI Engineer

============================================================
EDUCATION
============================================================
B.Tech in Artificial Intelligence & Data Science (2023 – Expected 2027)
Prathyusha Engineering College, Chennai, Tamil Nadu
• Cumulative GPA: 8.53 / 10.0
• Academic Standing: Zero active backlogs · Top Academic Standing
• Relevant Coursework: Machine Learning, Deep Learning, NLP, Computer Vision, Distributed Systems, DBMS, Data Structures & Algorithms

============================================================
WORK EXPERIENCE
============================================================
1. AI Intern — Chargebee (Feb 2026 – Aug 2026 | Chennai, India)
   • Built Leviathan, an anti-greenwashing and corporate sustainability audit platform using scikit-learn ensemble modeling (Random Forest, Gradient Boosting, Ridge) with a reported 0.88 R² predictive durability score.
   • Developed Greenwashing Inspector using TF-IDF vectorization and Gemini semantic reasoning to audit corporate claims against ISO 14021 standards.
   • Ingested multi-source product catalogs via Open Food Facts and Google Shopping APIs with reproducible validation suites.

2. XR Developer — XARC (May 2026 – Aug 2026 | Remote / Hybrid)
   • Engineered the XARC Nexus Aggregator desktop client using React, TypeScript, and Electron.
   • Integrated Unity Addressables and AWS S3 for on-demand cloud asset streaming, delta-updates, and SHA-256 cryptographic checksum validation.

3. Machine Learning Intern — Femtosoft Technologies (Jul 2025 – Aug 2025 | Chennai, India)
   • Developed supervised machine learning models with scikit-learn and Pandas across raw tabular datasets with rigorous exploratory data analysis.

4. Power BI Intern — Cognifyz Technologies (Sep 2024 – Oct 2024 | Remote)
   • Created executive BI reporting dashboards, complex DAX measures, and automated Power Query ETL pipelines.

============================================================
PUBLISHED OPEN SOURCE PACKAGES (PyPI)
============================================================
• llmfirewall-core (v1.1.0): Zero-network in-process prompt injection defense & PII masking firewall (~0.02ms latency).
• aireliability (v1.4.0): Deterministic agent reliability testing framework and CLI for AI execution graphs.
• aegis-resilience (v0.1.0): Autonomous telemetry isolation and resilient incident root-cause remediation framework.
• logicfalcon (v0.1.2): Dynamic agent workflow orchestration and logical branching engine.

============================================================
FLAGSHIP PROJECTS
============================================================
• NexaRAG: Enterprise document intelligence platform with dual-engine hybrid retrieval (pgvector HNSW + BM25 lexical), 7-tier context fusion (RAG+CAG+MAG), NeMo Guardrails, and citation tracking (321 passed tests, ~24.5ms retrieval latency).
• SENTINEL AI: Autonomous multi-camera perimeter defense system combining YOLOv8 spatial perception, ByteTrack object tracking, and deterministic spatial incursion gates.
• Venipuncture VR: OpenXR clinical simulation platform with 16-step procedural protocol, tactile 15°-30° angle tracking, and hybrid Whisper STT + pgvector clinical RAG.

============================================================
TECHNICAL SKILLS
============================================================
• AI & LLM Systems: Large Language Models, Hybrid RAG, Reciprocal Rank Fusion, Cross-Encoder Reranking, Token Budgets, Prompt Injection Defense, NeMo Guardrails, Evaluation Suites.
• Machine Learning: PyTorch, scikit-learn, YOLOv8, OpenCV, ByteTrack, NumPy, Pandas.
• Backend & Cloud: Python, FastAPI, TypeScript, React, Next.js, PostgreSQL, pgvector, Docker, AWS S3, GitHub Actions CI/CD.
`;

export function openResumeModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-resume-modal"));
  }
}

export function openRecruiterModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-recruiter-modal"));
  }
}

export function openPitchModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-pitch-modal"));
  }
}

export async function copyRecruiterBrief(): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(ATS_PLAIN_TEXT_RESUME);
    return true;
  } catch {
    return false;
  }
}

