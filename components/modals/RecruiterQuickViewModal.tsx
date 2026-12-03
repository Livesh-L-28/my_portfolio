"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Briefcase,
  Copy,
  Check,
  FileDown,
  Mail,
  Sparkles,
  Play,
} from "lucide-react";
import { PROFILE_LINKS } from "@/lib/links";
import { RECRUITER_DATA, ATS_PLAIN_TEXT_RESUME, openResumeModal, openPitchModal } from "@/lib/recruiter";
import { playClickSound } from "@/lib/sound";

export const RecruiterQuickViewModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      playClickSound();
      setIsOpen(true);
    };

    window.addEventListener("open-recruiter-modal", handleOpen);
    return () => window.removeEventListener("open-recruiter-modal", handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleCopySummary = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(ATS_PLAIN_TEXT_RESUME);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  const handleOpenResume = () => {
    setIsOpen(false);
    setTimeout(() => {
      openResumeModal();
    }, 150);
  };

  const handleOpenPitch = () => {
    setIsOpen(false);
    setTimeout(() => {
      openPitchModal();
    }, 150);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-modal-title"
            className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 shrink-0">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3
                      id="recruiter-modal-title"
                      className="font-sans font-extrabold text-slate-950 dark:text-white text-base sm:text-lg leading-tight"
                    >
                      Recruiter &amp; Hiring Fast-Track
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-[10px] font-mono text-emerald-800 dark:text-emerald-300 font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Actively Interviewing</span>
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                    Livesh L. · 30-Second Screening &amp; Candidate Match Dossier
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition-colors shadow-2xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied ATS Pack</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy ATS Brief</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close Recruiter Modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* Vitals Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-1">
                    Target Positions
                  </span>
                  <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
                    AI Systems Engineer, LLM Apps, Applied ML, Backend AI
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-1">
                    Availability &amp; Notice
                  </span>
                  <p className="text-xs font-sans font-bold text-emerald-700 dark:text-emerald-400 leading-snug flex items-center gap-1">
                    <span>Immediate / 2027 Roles</span>
                  </p>
                  <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                    Graduating May 2027 (Full-Time / Co-Op)
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-1">
                    Location &amp; Relocation
                  </span>
                  <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
                    Chennai, India
                  </p>
                  <p className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300 mt-0.5 font-semibold">
                    Open to Relocate (Bangalore, NCR, Remote)
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-1">
                    Academics &amp; Standing
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-bold font-mono text-emerald-700 dark:text-emerald-400">
                      8.53
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">/ 10 CGPA</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                    Zero active backlogs · Top standing
                  </p>
                </div>
              </div>

              {/* Four Proven Competencies (The "Why Livesh" Grid) */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Four Core Competencies Grounded in Code &amp; Benchmarks</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {/* Competency 1 */}
                  <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 font-sans">
                        1. Production LLM &amp; Hybrid RAG Systems
                      </span>
                      <span className="text-[10px] font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/60 px-2 py-0.5 rounded font-bold">
                        NexaRAG
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-medium">
                      Engineered multi-tenant hybrid retrieval pairing pgvector (HNSW) with sparse BM25 lexical search using Reciprocal Rank Fusion (~24.5ms avg latency). Enforces 7-tier context fusion (RAG+CAG+MAG) and NVIDIA NeMo guardrails.
                    </p>
                  </div>

                  {/* Competency 2 */}
                  <div className="rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/40 dark:bg-violet-950/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-violet-900 dark:text-violet-300 font-sans">
                        2. In-Process AI Security &amp; Firewalls
                      </span>
                      <span className="text-[10px] font-mono text-violet-700 dark:text-violet-400 bg-violet-100 dark:bg-violet-900/60 px-2 py-0.5 rounded font-bold">
                        llmfirewall-core
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-medium">
                      Authored and published PyPI library running zero-network, sub-0.03ms heuristic prompt-injection interception, DAN jailbreak prevention, and regex/Shannon-entropy PII masking. Zero cloud API cost.
                    </p>
                  </div>

                  {/* Competency 3 */}
                  <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 font-sans">
                        3. Enterprise ML &amp; Compliance Modeling
                      </span>
                      <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded font-bold">
                        Chargebee
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-medium">
                      Built the Leviathan sustainability audit platform at Chargebee (0.88 R² ensemble + ISO 14021 reasoning) and published ROBUST-ADAPT (343 tests, 73.4% optimizer RAM reduction).
                    </p>
                  </div>

                  {/* Competency 4 */}
                  <div className="rounded-2xl border border-cyan-200 dark:border-cyan-900/60 bg-cyan-50/40 dark:bg-cyan-950/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-cyan-900 dark:text-cyan-300 font-sans">
                        4. Full-Stack, Desktop ERP &amp; Spatial XR
                      </span>
                      <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/60 px-2 py-0.5 rounded font-bold">
                        LMS · TexVibe · XR
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans font-medium">
                      Shipped SENTINEL AI (YOLOv8), Venipuncture VR (Unity OpenXR), a 52-route Next.js 16 LMS with geofencing &amp; antivirus upload gate, and TexVibe offline .NET 8 WPF GST ERP.
                    </p>
                  </div>
                </div>
              </div>

              {/* Industry Internship Pedigree */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-amber-500" />
                  <span>Industry Internship History (4 Roles)</span>
                </h4>

                <div className="space-y-2.5">
                  {RECRUITER_DATA.internships.map((intern) => (
                    <div
                      key={intern.company}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-2">
                          <strong className="text-xs font-bold text-slate-950 dark:text-white font-sans">
                            {intern.company}
                          </strong>
                          <span className="text-slate-400 font-mono">•</span>
                          <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-semibold">
                            {intern.role}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                          {intern.impact}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 shrink-0 font-medium self-start">
                        {intern.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenPitch}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 px-3.5 py-2 text-xs font-sans font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Play className="h-3.5 w-3.5 fill-indigo-600 dark:fill-indigo-400 text-indigo-600 dark:text-indigo-400" />
                  <span>System Video Demo</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 text-xs font-sans font-bold shadow-md hover:bg-indigo-600 dark:hover:bg-indigo-100 transition-all cursor-pointer"
                >
                  <FileDown className="h-4 w-4" />
                  <span>View Official Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="sm:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy Brief"}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE_LINKS.email}?subject=Interview%20Inquiry%3A%20AI%20Engineer%20Role%20(Livesh%20L)&body=Hi%20Livesh%2C%0A%0AWe%20came%20across%20your%20AI%20systems%20portfolio%20and%20would%20love%20to%20connect%20for%20an%20initial%20introductory%20chat.`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-sans font-bold shadow-md transition-all cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact / Request Interview</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
