"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  FileDown,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  FileText,
  Eye,
} from "lucide-react";
import { PROFILE_LINKS } from "@/lib/links";
import { ATS_PLAIN_TEXT_RESUME } from "@/lib/recruiter";
import { playClickSound } from "@/lib/sound";

export const ResumeModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"pdf" | "ats">("pdf");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      playClickSound();
      setIsOpen(true);
    };

    window.addEventListener("open-resume-modal", handleOpen);
    return () => window.removeEventListener("open-resume-modal", handleOpen);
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

  const handleCopyText = async () => {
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
            aria-labelledby="resume-modal-title"
            className="relative w-full max-w-4xl h-[90vh] max-h-[880px] rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-10 flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-sans font-bold text-slate-950 dark:text-white text-sm sm:text-base leading-tight"
                  >
                    Livesh L. — Resume
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    B.Tech AI &amp; Data Science · Prathyusha Eng. College (CGPA 8.53)
                  </p>
                </div>
              </div>

              {/* View Switcher: PDF vs ATS Plain Text */}
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-xl bg-slate-200/80 dark:bg-slate-800 p-0.5 border border-slate-300 dark:border-slate-700 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab("pdf")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      activeTab === "pdf"
                        ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white font-bold shadow-xs"
                        : "text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>PDF Viewer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("ats")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      activeTab === "ats"
                        ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white font-bold shadow-xs"
                        : "text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                    <span>ATS Text</span>
                  </button>
                </div>

                {/* Direct Action Icons */}
                <div className="flex items-center gap-1.5">
                  <a
                    href={PROFILE_LINKS.resumePdf}
                    download="Livesh_L_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Download Official PDF"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-indigo-200/90 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition-colors shadow-2xs"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <a
                    href={PROFILE_LINKS.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open in new window"
                    className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label="Close Resume Modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 w-full bg-slate-100 dark:bg-slate-950 overflow-hidden relative">
              {activeTab === "pdf" ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-2 sm:p-4">
                  <iframe
                    src={`${PROFILE_LINKS.resumePdf}#toolbar=1&navpanes=0`}
                    title="Livesh L Official Resume"
                    className="w-full h-full rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner bg-white"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col p-4 sm:p-6 overflow-hidden">
                  <div className="flex items-center justify-between gap-3 mb-3 shrink-0">
                    <div>
                      <p className="text-xs font-mono text-slate-800 dark:text-slate-300 font-semibold">
                        Optimized plain-text format for Applicant Tracking Systems (ATS) like Greenhouse, Lever &amp; Workday.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 text-xs font-mono font-bold shadow-sm transition-all active:scale-95 cursor-pointer shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy All Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex-1 overflow-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre leading-relaxed selection:bg-indigo-500/20">
                    {ATS_PLAIN_TEXT_RESUME}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 text-xs font-mono text-slate-600 dark:text-slate-400 shrink-0">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available for Full-Time &amp; Co-Op (2026/27)</span>
                </span>
                <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
                <span className="hidden sm:inline">Chennai, India (Open to Relocate)</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500">Press ESC to dismiss</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
