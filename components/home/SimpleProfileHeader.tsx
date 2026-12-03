"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FileDown,
  Mail,
  GraduationCap,
  MapPin,
  Briefcase,
  Package,
  Play,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { PROFILE_LINKS } from "@/lib/links";
import { openResumeModal, openRecruiterModal, openPitchModal } from "@/lib/recruiter";
import { playClickSound } from "@/lib/sound";

export const SimpleProfileHeader: React.FC = () => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      playClickSound();
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section id="profile" className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Top Status & Role Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-1 text-xs font-mono text-emerald-800 dark:text-emerald-300 font-bold shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Immediate &amp; 2027 Roles</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/60 px-3 py-1 text-xs font-mono text-indigo-800 dark:text-indigo-300 font-semibold shadow-2xs">
              <Sparkles className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
              <span>CGPA 8.53 · Final Year</span>
            </div>
          </div>

          {/* Profile Identity Bar: Avatar + Headline */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-2xl overflow-hidden border-2 border-indigo-200 dark:border-indigo-800 shadow-md shrink-0 bg-slate-900">
              <Image
                src="https://avatars.githubusercontent.com/u/179620276?v=4"
                alt="Livesh L"
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
                  Livesh L
                </h1>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors"
                >
                  @Livesh-L-28
                </a>
              </div>
              <p className="text-base sm:text-lg font-sans font-bold text-indigo-700 dark:text-indigo-400">
                AI Systems Engineer
              </p>
              <p className="text-sm font-sans text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed font-medium">
                Architecting production-grade AI systems, hybrid RAG with pgvector &amp; BM25, and in-process LLM security firewalls. Final-year B.Tech in Artificial Intelligence &amp; Data Science at Prathyusha Engineering College with an 8.53 CGPA.
              </p>
            </div>
          </div>

          {/* Quick Screening Facts Bento */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                <GraduationCap className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                <span>Academics</span>
              </div>
              <p className="text-xs font-sans font-bold text-slate-900 dark:text-white">
                B.Tech AI &amp; DS · <span className="text-emerald-600 dark:text-emerald-400 font-mono">8.53 CGPA</span>
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                <Briefcase className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Internships</span>
              </div>
              <p className="text-xs font-sans font-bold text-slate-900 dark:text-white truncate">
                Chargebee · XARC · Femtosoft
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                <Package className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Open Source</span>
              </div>
              <p className="text-xs font-sans font-bold text-slate-900 dark:text-white">
                5 PyPI Packages · 1.8k+ DLs
              </p>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <span>Location</span>
              </div>
              <p className="text-xs font-sans font-bold text-slate-900 dark:text-white">
                Chennai · Open to Relocate
              </p>
            </div>
          </div>

          {/* Primary Action Buttons Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                openResumeModal();
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 px-4 text-xs font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <FileDown className="h-4 w-4 text-indigo-400 dark:text-indigo-600" />
              <span>Resume (PDF)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                openPitchModal();
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/90 dark:bg-indigo-950/70 px-4 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <Play className="h-3.5 w-3.5 fill-indigo-600 dark:fill-indigo-400 text-indigo-600 dark:text-indigo-400" />
              <span>System Video Demo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                openRecruiterModal();
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <Briefcase className="h-3.5 w-3.5 text-indigo-500" />
              <span>Recruiter Dossier</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>

            <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-slate-400 transition-all shadow-2xs hover:scale-105 active:scale-95"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-300 transition-all shadow-2xs hover:scale-105 active:scale-95"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${PROFILE_LINKS.email}`}
                title={`Copy ${PROFILE_LINKS.email}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 transition-all shadow-2xs active:scale-95 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden md:inline">Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE_LINKS.email}`}
                aria-label="Email Livesh L"
                title={`Open email app (${PROFILE_LINKS.email})`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 transition-all shadow-2xs hover:scale-105 active:scale-95"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Core Tech Stack Pills & Scroll Prompt */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-mono text-slate-500 font-bold mr-1">Stack:</span>
              {[
                "Python",
                "PyTorch",
                "pgvector",
                "BM25",
                "FastAPI",
                "TypeScript",
                "Next.js",
                "Docker",
                "Unity OpenXR",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 px-2.5 py-0.5 text-xs font-mono text-slate-800 dark:text-slate-300 font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>

            <motion.a
              href="#experience"
              aria-label="Scroll to experience"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-mono font-bold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-1 px-2.5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50"
            >
              <span>Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-3.5 w-3.5 text-indigo-500" />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

