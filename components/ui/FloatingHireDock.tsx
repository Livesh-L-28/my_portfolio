"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  FileDown,
  Copy,
  Check,
  Mail,
  ArrowUp,
} from "lucide-react";
import { openResumeModal, openRecruiterModal, ATS_PLAIN_TEXT_RESUME } from "@/lib/recruiter";
import { playClickSound, playSuccessChord } from "@/lib/sound";

export const FloatingHireDock: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;

      // Show after scrolling past 320px, hide if within 250px of page bottom (contact/footer area)
      const nearBottom = scrollY + windowHeight > docHeight - 220;
      if (scrollY > 320 && !nearBottom) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyATS = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(ATS_PLAIN_TEXT_RESUME);
        playSuccessChord();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  const handleOpenRecruiter = () => {
    playClickSound();
    openRecruiterModal();
  };

  const handleOpenResume = () => {
    playClickSound();
    openResumeModal();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[94vw] select-none"
        >
          <div className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-slate-300/90 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl px-2.5 sm:px-3.5 py-2 shadow-2xl shadow-indigo-950/15 dark:shadow-slate-950/80">
            {/* Identity & Live Availability Pulse */}
            <button
              type="button"
              onClick={handleOpenRecruiter}
              className="flex items-center gap-2 pl-1 pr-2 hover:opacity-90 transition-opacity cursor-pointer text-left focus-visible:outline-none"
              title="Click for Recruiter Fast-Track Dossier"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <div className="flex flex-col leading-none hidden md:flex">
                <span className="font-sans font-bold text-xs text-slate-950 dark:text-white">
                  Livesh L.
                </span>
                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                  Available for Hire
                </span>
              </div>
            </button>

            <span className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 hidden md:block" aria-hidden="true" />

            {/* Quick Actions */}
            <button
              type="button"
              onClick={handleOpenRecruiter}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-700 px-3 py-1.5 text-xs font-sans font-bold text-white shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Briefcase className="h-3 w-3" />
              <span>For Recruiters</span>
            </button>

            <button
              type="button"
              onClick={handleOpenResume}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 px-2.5 sm:px-3 py-1.5 text-xs font-sans font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-700 transition-all active:scale-95 cursor-pointer"
            >
              <FileDown className="h-3 w-3 text-indigo-500" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={handleCopyATS}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 px-2.5 sm:px-3 py-1.5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all active:scale-95 cursor-pointer"
              title="Copy ATS Candidate Profile to Clipboard"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-slate-500" />
                  <span>Copy ATS</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 px-2.5 sm:px-3 py-1.5 text-xs font-sans font-semibold text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-700 transition-all active:scale-95 cursor-pointer"
            >
              <Mail className="h-3 w-3 text-indigo-500" />
              <span className="hidden sm:inline">Contact</span>
            </a>

            <button
              type="button"
              onClick={() => {
                playClickSound();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Scroll back to top"
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition-all active:scale-95 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
