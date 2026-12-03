"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Play,
  ArrowRight,
  FileText,
  CheckCircle2,
  Cpu,
  Layers,
  Download,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { VideoModal } from "@/components/projects/VideoModal";
import { playClickSound } from "@/lib/sound";

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterGroup: "llm-security" | "ml-fintech" | "vr-vision" | "fullstack-erp";
  badgeMetric: string;
  thumbnail: string;
  tagline: string;
  keyPoints: string[];
  technologies: string[];
  liveUrl?: string;
  apkUrl?: string;
  demoVideoUrl?: string;
  githubUrl: string;
  simulatorUrl?: string;
  isVenipuncture?: boolean;
}

const FEATURED_SYSTEMS: ProjectItem[] = [
  {
    id: "nexarag",
    slug: "nexarag",
    title: "NexaRAG — Enterprise Hybrid RAG",
    category: "LLM & Hybrid RAG",
    filterGroup: "llm-security",
    badgeMetric: "⚡ ~24.5ms Latency · 321 Tests",
    thumbnail: "/images/projects/nexarag.jpg",
    tagline:
      "Dual-engine hybrid retrieval merging dense embeddings in pgvector with sparse BM25 indexing via Reciprocal Rank Fusion (RRF).",
    keyPoints: [
      "Eliminates enterprise config hallucinations on exact alphanumeric IDs",
      "7-tier context fusion with 6,000-token dynamic context budget",
    ],
    technologies: ["pgvector", "FastAPI", "BM25", "PostgreSQL", "Docker", "React"],
    githubUrl: "https://github.com/Livesh-L-28/Nexa_RAG",
    demoVideoUrl: "/videos/nexa_rag_demo.mov",
    simulatorUrl: "/projects/nexarag#sandbox",
  },
  {
    id: "sentinel-ai",
    slug: "sentinel-ai",
    title: "Sentinel AI — Autonomous Guardrail Gateway",
    category: "AI Security & Vision",
    filterGroup: "llm-security",
    badgeMetric: "🛡️ <0.05ms Latency · 99.4% Accuracy",
    thumbnail: "/images/projects/sentinel.jpg",
    tagline:
      "Autonomous security guardrail with sub-millisecond prompt injection interception and automated YOLOv8 computer vision zone inspection.",
    keyPoints: [
      "Fail-closed zero-network prompt injection & jailbreak interception",
      "Real-time computer vision PPE compliance verification",
    ],
    technologies: ["FastAPI", "YOLOv8", "Redis", "Python", "Docker", "PyTorch"],
    githubUrl: "https://github.com/Livesh-L-28/AI_Agent_CV",
    liveUrl: "https://sentinel-ai-5uz2.onrender.com",
    simulatorUrl: "/projects/sentinel-ai#security-sandbox",
  },
  {
    id: "wealthos",
    slug: "wealthos",
    title: "WealthOS — Financial Intelligence OS",
    category: "FinTech · Web & Android APK",
    filterGroup: "ml-fintech",
    badgeMetric: "💳 Live Web + APK v0.2.0 · 580 Tests",
    thumbnail: "/images/projects/wealthos.jpg",
    tagline:
      "Multi-tenant personal wealth management OS with a PostgreSQL double-entry general ledger (RLS), Next.js 14 Web app, and 59 MB Android release APK.",
    keyPoints: [
      "Immutable double-entry ledger (NUMERIC 18,4) with FIFO LTCG/STCG tax engine",
      "Cross-device offline SQLite/cloud sync across Vercel Web & Expo Android APK",
    ],
    technologies: ["Next.js 14", "Expo React Native", "FastAPI", "PostgreSQL RLS", "Celery", "Android APK"],
    githubUrl: "https://github.com/Livesh-L-28/WealthOS/tree/feature/final-financial-intelligence-production",
    liveUrl: "https://wealthos-psi-khaki.vercel.app",
    apkUrl: "https://github.com/Livesh-L-28/WealthOS/raw/feature/final-financial-intelligence-production/release/wealthos-release.apk",
  },
  {
    id: "leviathan",
    slug: "leviathan",
    title: "Leviathan — Sustainability & Audit Platform",
    category: "Sustainability & NLP",
    filterGroup: "ml-fintech",
    badgeMetric: "🌱 R² = 0.88 · Built at Chargebee",
    thumbnail: "/images/projects/leviathan.jpg",
    tagline:
      "Scikit-learn ensemble and Gemini reasoning to predict product carbon footprints and audit corporate greenwashing against ISO 14021.",
    keyPoints: [
      "Trained 0.88 R² ensemble regression model on product attribute datasets",
      "Automated ISO 14021 greenwashing audit with TF-IDF and Gemini semantic reasoning",
    ],
    technologies: ["scikit-learn", "Gemini API", "TF-IDF", "Python", "REST APIs"],
    githubUrl: "https://github.com/Livesh-L-28/Leviathan",
    demoVideoUrl: "/videos/leviathan_demo.mp4",
  },
  {
    id: "venipuncture-vr",
    slug: "venipuncture-vr",
    title: "Venipuncture VR — Clinical Simulation",
    category: "Clinical VR & Vision",
    filterGroup: "vr-vision",
    badgeMetric: "🥽 Unity OpenXR · Published Paper",
    thumbnail: "/images/projects/venipuncture.jpg",
    tagline:
      "Procedural haptic venipuncture medical training simulation with real-time AI procedure assessment on Meta Quest headsets.",
    keyPoints: [
      "Sub-millimeter vein puncture depth & angle tracking with haptics",
      "Published clinical research paper & 5 recorded clinical demonstrations",
    ],
    technologies: ["Unity", "OpenXR", "C#", "FastAPI", "Medical LLM", "Quest 3"],
    githubUrl: "https://github.com/Livesh-L-28/Medical_VR",
    isVenipuncture: true,
  },
  {
    id: "banksight",
    slug: "banksight",
    title: "BankSight — Banking Intelligence & Churn AI",
    category: "FinTech & Enterprise ML",
    filterGroup: "ml-fintech",
    badgeMetric: "📊 60–90d Churn Lead · 31 Tests",
    thumbnail: "/images/projects/banksight.jpg",
    tagline:
      "Enterprise customer 360 intelligence, multi-dimensional RFM segmentation, and machine learning churn prediction with SHAP explainability.",
    keyPoints: [
      "Preemptive churn defection detection 60–90 days in advance",
      "Explainable ML with SHAP drivers and automated RM playbooks",
    ],
    technologies: ["FastAPI", "PostgreSQL", "scikit-learn", "XGBoost", "SHAP", "Docker"],
    githubUrl: "https://github.com/Livesh-L-28/banksight",
  },
  {
    id: "ai-visual-memory",
    slug: "ai-visual-memory",
    title: "AI Visual Memory & Spatial Tracking",
    category: "Computer Vision & ML",
    filterGroup: "vr-vision",
    badgeMetric: "🧠 30–50ms Re-ID · Live Staging",
    thumbnail: "/images/projects/visualmemory.jpg",
    tagline:
      "Persistent visual memory bank pairing YOLOv11 and ByteTrack with CLIP embeddings and FAISS for natural language video retrieval.",
    keyPoints: [
      "Continuous object re-identification across camera frames with ByteTrack",
      "Natural language video search queries over historical surveillance feeds",
    ],
    technologies: ["YOLOv11", "ByteTrack", "CLIP", "FAISS", "FastAPI", "React"],
    githubUrl: "https://github.com/Livesh-L-28/AI-Visual-Memory-System",
    liveUrl: "https://ai-visual-memory-system.onrender.com",
  },
  {
    id: "lms-system",
    slug: "lms-system",
    title: "LMS System — Enterprise Platform",
    category: "Full Stack & Cloud",
    filterGroup: "fullstack-erp",
    badgeMetric: "🌐 Live Staging · 52 API Routes",
    thumbnail: "/images/projects/lmssystem.jpg",
    tagline:
      "Enterprise Learning Management System with W3C geofenced attendance, zero-trust in-memory antivirus task verification, and split-pane grading.",
    keyPoints: [
      "Physical campus integrity (<= 100m) with W3C coordinates and Wi-Fi CIDR checks",
      "Zero-trust in-memory antivirus magic-byte scanner preventing binary code execution",
    ],
    technologies: ["Next.js 16", "React 19", "MongoDB", "Prisma", "Docker", "AWS S3"],
    githubUrl: "https://github.com/Livesh-L-28/LMS_System",
    liveUrl: "https://arvr-academy-staging.onrender.com",
  },
  {
    id: "texvibe-gst-billing",
    slug: "texvibe-gst-billing",
    title: "TexVibe — GST Billing & ERP System",
    category: "Desktop ERP & FinTech",
    filterGroup: "fullstack-erp",
    badgeMetric: "📦 Offline Installer · C# .NET 8 WPF",
    thumbnail: "/images/projects/texvibe.jpg",
    tagline:
      "Enterprise offline multi-company GST billing software built with WPF, .NET 8, EF Core SQLite, and QuestPDF vector invoicing.",
    keyPoints: [
      "Multi-company dual terminal architecture (Admin & Cashier) with role-based access control",
      "Automated Intra/Inter-state GST split (CGST/SGST/IGST) and QuestPDF vector invoice engine",
    ],
    technologies: ["C# 12", ".NET 8", "WPF / XAML", "EF Core", "SQLite", "QuestPDF", "Inno Setup"],
    githubUrl: "https://github.com/Livesh-L-28/TexVibe-GST-Billing",
    liveUrl: "https://github.com/Livesh-L-28/TexVibe-GST-Billing/releases/tag/v1.0.0",
  },
  {
    id: "worksphere",
    slug: "worksphere",
    title: "WorkSphere — Multi-Tenant SaaS",
    category: "Full-Stack & Realtime",
    filterGroup: "fullstack-erp",
    badgeMetric: "⚡ Live App · 20 Prisma Models",
    thumbnail: "/images/projects/worksphere.jpg",
    tagline:
      "Enterprise multi-tenant project management and real-time collaboration SaaS built with React 19, Express 5, Prisma 6, Socket.IO, and BullMQ.",
    keyPoints: [
      "Zero cross-tenant IDOR disclosure (404) with Argon2id, in-memory JWT & SHA-256 AuditLogs",
      "Real-time @dnd-kit Kanban sync via transactional outbox, Redis Socket.IO adapter & S3 presigned uploads",
    ],
    technologies: ["React 19", "Express 5", "Prisma 6", "PostgreSQL", "Socket.IO", "Redis", "BullMQ"],
    githubUrl: "https://github.com/Livesh-L-28/worksphere",
    liveUrl: "https://worksphere-ten-jade.vercel.app",
  },
];

const CATEGORY_TABS = [
  { id: "all", label: "All Featured (10)" },
  { id: "llm-security", label: "⚡ LLM, RAG & Security (2)" },
  { id: "ml-fintech", label: "📊 Applied ML & FinTech (3)" },
  { id: "vr-vision", label: "🥽 Clinical VR & Vision (2)" },
  { id: "fullstack-erp", label: "🏗️ Full-Stack & ERP (3)" },
];

export const SimpleProjectCards: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | undefined>();
  const [currentVideoTitle, setCurrentVideoTitle] = useState<string>("");

  const handleOpenVideo = (url: string, title: string) => {
    playClickSound();
    setCurrentVideoUrl(url);
    setCurrentVideoTitle(title);
    setVideoModalOpen(true);
  };

  const filteredProjects =
    selectedCategory === "all"
      ? FEATURED_SYSTEMS
      : FEATURED_SYSTEMS.filter((p) => p.filterGroup === selectedCategory);

  return (
    <section id="projects" className="relative py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-mono text-indigo-800 dark:text-indigo-300 mb-3 shadow-xs font-semibold">
              <span>03</span>
              <span className="text-indigo-400 dark:text-indigo-600">{"//"}</span>
              <span>Top GitHub Repositories &amp; Flagship Systems</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 font-sans leading-relaxed font-medium max-w-xl">
              Curated production systems from <a href="https://github.com/Livesh-L-28" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">@Livesh-L-28</a> covering Hybrid RAG, Full-Stack LMS, offline GST billing ERP, FinTech churn prediction, clinical VR, and in-process LLM security.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-2xs transition-all hover:translate-x-0.5 self-start sm:self-auto shrink-0"
          >
            <span>All 18 Projects</span>
            <ArrowRight className="h-3.5 w-3.5 text-indigo-500" />
          </Link>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 mr-1 font-semibold uppercase tracking-wider">
            <Layers className="h-3.5 w-3.5 text-indigo-500" />
            <span>Filter:</span>
          </div>
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  setSelectedCategory(tab.id);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-bold shadow-md scale-[1.02]"
                    : "bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Responsive Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group hover:border-indigo-300 dark:hover:border-indigo-700/60 relative"
            >
              <div>
                {/* 16:9 Thumbnail Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority={index < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Badges on Thumbnail */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white font-bold">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-[10px] font-mono text-white font-bold shadow-xs">
                      {project.badgeMetric}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed line-clamp-2">
                    {project.tagline}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-3.5 space-y-1.5">
                    {project.keyPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-600 dark:text-slate-300 font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack Pills (capped to 4 on homepage for cleaner card height) */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-mono text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 px-2 py-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 font-medium">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons Bar */}
              <div className="mt-auto px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5 bg-slate-50/50 dark:bg-slate-900/40">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex h-10 sm:h-8 items-center gap-1.5 text-xs font-sans font-bold text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Case Study</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  {project.simulatorUrl && (
                    <Link
                      href={project.simulatorUrl}
                      className="inline-flex h-10 sm:h-8 items-center gap-1 rounded-lg border border-cyan-300 dark:border-cyan-800 bg-cyan-50 dark:bg-cyan-950/60 px-3 sm:px-2.5 text-[11px] font-mono font-bold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 transition-all shadow-2xs"
                    >
                      <Cpu className="h-3 w-3" />
                      <span>Simulator</span>
                    </Link>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        project.liveUrl.includes("onrender.com")
                          ? "Hosted on Render (free/staging tier may take ~30s on cold start)"
                          : undefined
                      }
                      className="inline-flex h-10 sm:h-8 items-center gap-1 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3 sm:px-2.5 text-[11px] font-mono font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all shadow-2xs"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>
                        {project.liveUrl.includes("/releases/")
                          ? "Installer (.exe)"
                          : project.liveUrl.includes("onrender.com")
                          ? "Live (Staging)"
                          : "Live App"}
                      </span>
                    </a>
                  )}

                  {project.apkUrl && (
                    <a
                      href={project.apkUrl}
                      download="wealthos-release.apk"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Download Android APK (v0.2.0 · 59 MB)"
                      className="inline-flex h-10 sm:h-8 items-center gap-1 rounded-lg border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/60 px-3 sm:px-2.5 text-[11px] font-mono font-bold text-violet-800 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/60 transition-all shadow-2xs"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download APK</span>
                    </a>
                  )}

                  {project.isVenipuncture ? (
                    <Link
                      href={`/projects/${project.slug}#demos-gallery`}
                      className="inline-flex h-10 sm:h-8 items-center gap-1 rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/60 px-3 sm:px-2.5 text-[11px] font-mono font-bold text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-all shadow-2xs"
                    >
                      <Play className="h-3 w-3 fill-sky-700 text-sky-700 dark:fill-sky-400 dark:text-sky-400" />
                      <span>5 VR Demos</span>
                    </Link>
                  ) : (
                    project.demoVideoUrl && (
                      <button
                        type="button"
                        onClick={() => handleOpenVideo(project.demoVideoUrl!, project.title)}
                        className="inline-flex h-10 sm:h-8 items-center gap-1 rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/60 px-3 sm:px-2.5 text-[11px] font-mono font-bold text-sky-800 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-all cursor-pointer shadow-2xs"
                      >
                        <Play className="h-3 w-3 fill-sky-700 text-sky-700 dark:fill-sky-400 dark:text-sky-400" />
                        <span>Demo</span>
                      </button>
                    )
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-all shadow-2xs"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Directory Link */}
        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-2.5 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-2xs transition-all hover:scale-[1.02]"
          >
            <span>Browse All 18 Engineering Projects in Directory</span>
            <ArrowRight className="h-3.5 w-3.5 text-indigo-500" />
          </Link>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        videoUrl={currentVideoUrl}
        title={currentVideoTitle}
      />
    </section>
  );
};
