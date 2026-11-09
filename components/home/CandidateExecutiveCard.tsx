"use client";

import React, { useState } from "react";
import {
  FileDown,
  Briefcase,
  Copy,
  Check,
  Mail,
  GraduationCap,
  MapPin,
  Layers,
  ArrowRight,
  Play,
} from "lucide-react";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { PROFILE_LINKS } from "@/lib/links";
import { openResumeModal, openRecruiterModal, openPitchModal, ATS_PLAIN_TEXT_RESUME } from "@/lib/recruiter";
import { playSuccessChord } from "@/lib/sound";

export const CandidateExecutiveCard: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyATS = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(ATS_PLAIN_TEXT_RESUME);
        playSuccessChord();
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // fallback
    }
  };

  const handleOpenRecruiter = (e: React.MouseEvent) => {
    e.preventDefault();
    openRecruiterModal();
  };

  const handleOpenResume = (e: React.MouseEvent) => {
    e.preventDefault();
    openResumeModal();
  };

  const handleOpenPitch = (e: React.MouseEvent) => {
    e.preventDefault();
    openPitchModal();
  };

  return (
    <div className="relative w-full rounded-3xl border border-indigo-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-2xl p-5 sm:p-7 shadow-xl shadow-indigo-950/5 dark:shadow-none transition-all duration-300 overflow-hidden group">
      {/* Radiant ambient mesh glow behind card */}
      <div className="absolute top-0 right-0 -z-10 h-64 w-64 rounded-full bg-indigo-500/10 dark:bg-indigo-500/05 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 h-64 w-64 rounded-full bg-cyan-400/10 dark:bg-cyan-400/05 blur-3xl pointer-events-none" />

      {/* Top Bar: Identity + Live Availability Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <ProfileAvatar size="md" showStatus={false} />
            <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 shadow-xs" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-sans font-black text-lg sm:text-xl text-slate-950 dark:text-white tracking-tight">
                Livesh L.
              </h3>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 font-bold">•</span>
              <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">
                Executive Profile
              </span>
            </div>
            <p className="text-xs sm:text-sm font-sans font-medium text-slate-700 dark:text-slate-300 mt-0.5">
              AI Systems Engineer · LLM Applications, Security &amp; Hybrid RAG
            </p>
          </div>
        </div>

        {/* Live Availability Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/90 dark:bg-emerald-950/60 px-3 py-1.5 text-xs font-mono text-emerald-800 dark:text-emerald-300 font-bold shadow-xs self-start sm:self-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Actively Interviewing</span>
          <span className="text-emerald-400 dark:text-emerald-600 font-bold">•</span>
          <span className="font-medium text-[11px]">Full-Time &amp; Co-Op (2026/27)</span>
        </div>
      </div>

      {/* Middle Grid: The 4 Recruiter Screening Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-slate-200/80 dark:border-slate-800">
        {/* Item 1: Target Roles */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
            <Briefcase className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Target Roles</span>
          </div>
          <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
            AI Systems Engineer · LLM Engineer · Applied ML · Backend AI
          </p>
        </div>

        {/* Item 2: Enterprise Internships */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
            <Layers className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Internship Pedigree</span>
          </div>
          <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
            <strong className="text-indigo-700 dark:text-indigo-300">Chargebee</strong> (AI Intern) · <strong className="text-cyan-700 dark:text-cyan-300">XARC</strong> (XR Dev) · Femtosoft
          </p>
        </div>

        {/* Item 3: Degree & Standing */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <span>Academics</span>
          </div>
          <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
            B.Tech AI &amp; DS · <span className="text-emerald-700 dark:text-emerald-400 font-mono">8.53 CGPA</span> (Zero Backlogs)
          </p>
        </div>

        {/* Item 4: Location & Relocation */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
            <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>Location &amp; Mobility</span>
          </div>
          <p className="text-xs font-sans font-bold text-slate-950 dark:text-white leading-snug">
            Chennai, India · <span className="text-indigo-700 dark:text-indigo-400 font-semibold">Open to Relocate (Bangalore, NCR, Remote)</span>
          </p>
        </div>
      </div>

      {/* Bottom Action Bar: Instant Screening Tools for Recruiters */}
      <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Button 1: For Recruiters Fast-Track Modal */}
          <button
            type="button"
            onClick={handleOpenRecruiter}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/35 transition-all cursor-pointer active:scale-95"
          >
            <Briefcase className="h-3.5 w-3.5 text-indigo-200" />
            <span>For Recruiters (Fast-Track)</span>
            <ArrowRight className="h-3.5 w-3.5 text-indigo-200 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Button 2: In-Browser Resume */}
          <button
            type="button"
            onClick={handleOpenResume}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-300 transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <FileDown className="h-3.5 w-3.5 text-indigo-500" />
            <span>View Resume (PDF)</span>
          </button>

          {/* Button 3: 60s Video Pitch */}
          <button
            type="button"
            onClick={handleOpenPitch}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/60 px-3.5 py-2.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 transition-all cursor-pointer shadow-xs active:scale-95"
            title="Watch 60-Second Video Intro & Pitch"
          >
            <Play className="h-3.5 w-3.5 fill-indigo-600 dark:fill-indigo-400 text-indigo-600 dark:text-indigo-400" />
            <span>60s Pitch</span>
          </button>

          {/* Button 3: 1-Click Copy ATS Brief */}
          <button
            type="button"
            onClick={handleCopyATS}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer shadow-xs active:scale-95"
            title="Copy pre-formatted ATS summary to clipboard for Greenhouse / Lever / Workday"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">ATS Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-500" />
                <span>Copy ATS Pack</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Email Action */}
        <a
          href={`mailto:${PROFILE_LINKS.email}?subject=Interview%20Inquiry%3A%20AI%20Engineer%20Role%20(Livesh%20L)&body=Hi%20Livesh%2C%0A%0AWe%20reviewed%20your%20portfolio%20and%20would%20love%20to%20schedule%20an%20initial%20interview.`}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-2"
        >
          <Mail className="h-3.5 w-3.5 text-indigo-500" />
          <span>Request Interview ({PROFILE_LINKS.email})</span>
        </a>
      </div>
    </div>
  );
};
