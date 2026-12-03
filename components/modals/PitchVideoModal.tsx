"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Play,
  FileDown,
  Briefcase,
  Mail,
  Clock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PROFILE_LINKS } from "@/lib/links";
import { openResumeModal, openRecruiterModal } from "@/lib/recruiter";
import { playClickSound } from "@/lib/sound";

export const PitchVideoModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      playClickSound();
      setIsOpen(true);
    };

    window.addEventListener("open-pitch-modal", handleOpen);
    return () => window.removeEventListener("open-pitch-modal", handleOpen);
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

  // Pause video on close
  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isOpen]);

  const handleOpenResume = () => {
    setIsOpen(false);
    setTimeout(() => {
      openResumeModal();
    }, 150);
  };

  const handleOpenRecruiter = () => {
    setIsOpen(false);
    setTimeout(() => {
      openRecruiterModal();
    }, 150);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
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
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pitch-modal-title"
            className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 shrink-0">
                  <Play className="h-4 w-4 fill-white" />
                </div>
                <div>
                  <h3
                    id="pitch-modal-title"
                    className="font-sans font-bold text-slate-950 dark:text-white text-sm sm:text-base leading-tight"
                  >
                    NexaRAG — Live System Walkthrough Demo
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Hybrid RAG (pgvector + BM25) · NeMo Guardrails · Citation Tracking
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-[10px] font-mono text-emerald-800 dark:text-emerald-300 font-bold">
                  <Clock className="h-3 w-3" />
                  <span>System Demo</span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close Pitch Modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Video Stage */}
            <div className="relative bg-slate-950 aspect-[16/9] w-full max-h-[50vh] overflow-hidden flex items-center justify-center">
              <video
                ref={videoRef}
                src="/videos/nexa_rag_demo.mov"
                poster="/images/projects/nexarag.jpg"
                controls
                autoPlay
                playsInline
                muted={isMuted}
                className="w-full h-full object-contain"
              />

              {/* Custom Mute/Unmute Overlay Toggle */}
              <button
                type="button"
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-mono border border-slate-700 backdrop-blur-md shadow-lg transition-all cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-amber-400" />
                    <span>Unmute Audio</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Mute Audio</span>
                  </>
                )}
              </button>
            </div>

            {/* Pitch Chapters & Key Takeaways */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
                System Highlights Covered in This Walkthrough:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold block">
                    STAGE 01
                  </span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-sans">
                    Document Ingestion
                  </strong>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    Token-aware chunking and multi-tenant indexing into pgvector + BM25.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                  <span className="text-[10px] text-violet-600 dark:text-violet-400 font-bold block">
                    STAGE 02
                  </span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-sans">
                    Hybrid RRF Retrieval
                  </strong>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    pgvector HNSW + BM25 lexical fusion &amp; cross-encoder reranking (~24.5ms).
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                  <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-bold block">
                    STAGE 03
                  </span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-sans">
                    NeMo Guardrails Gate
                  </strong>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    Prompt-injection defense &amp; 7-tier 6,000-token context fusion.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3">
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                    STAGE 04
                  </span>
                  <strong className="text-slate-900 dark:text-white block mt-0.5 font-sans">
                    Citation-Grounded SSE
                  </strong>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">
                    Streaming answers backed by 321 passing automated tests &amp; 5 PyPI tools.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-sans font-bold text-slate-800 dark:text-slate-200 hover:border-indigo-400 transition-all cursor-pointer shadow-2xs"
                >
                  <FileDown className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Official Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenRecruiter}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-700 text-white px-3.5 py-2 text-xs font-sans font-bold shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Briefcase className="h-3.5 w-3.5 text-indigo-200" />
                  <span>Recruiter Dossier</span>
                </button>
              </div>

              <a
                href={`mailto:${PROFILE_LINKS.email}?subject=Interview%20Request%3A%20AI%20Systems%20Engineer%20Role%20(Livesh%20L)&body=Hi%20Livesh%2C%0A%0AWe%20watched%20your%2060-second%20engineering%20pitch%20and%20would%20love%20to%20connect%20for%20an%20initial%20interview.`}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-1"
              >
                <Mail className="h-3.5 w-3.5 text-indigo-500" />
                <span>Contact Livesh ({PROFILE_LINKS.email})</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
