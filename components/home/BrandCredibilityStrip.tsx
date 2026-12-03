"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface BrandItem {
  id: string;
  name: string;
  category: "Enterprise Internship" | "Academic Pedigree" | "Open Source";
  roleOrHonor: string;
  metric?: string;
  badgeColor: string;
}

const BRANDS: BrandItem[] = [
  {
    id: "chargebee",
    name: "Chargebee",
    category: "Enterprise Internship",
    roleOrHonor: "AI Intern · Sustainability & ML",
    metric: "0.88 R² Ensemble Model",
    badgeColor: "text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-800",
  },
  {
    id: "xarc",
    name: "XARC",
    category: "Enterprise Internship",
    roleOrHonor: "XR Developer · React & Electron",
    metric: "AWS S3 Asset Pipeline",
    badgeColor: "text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800",
  },
  {
    id: "femtosoft",
    name: "Femtosoft Technologies",
    category: "Enterprise Internship",
    roleOrHonor: "Machine Learning Intern",
    metric: "Feature Eng. & scikit-learn",
    badgeColor: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800",
  },
  {
    id: "iit-madras",
    name: "IIT Madras (NPTEL)",
    category: "Academic Pedigree",
    roleOrHonor: "Joy of Computing using Python",
    metric: "Elite Grade (77% Score)",
    badgeColor: "text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800",
  },
  {
    id: "pypi",
    name: "Official PyPI Author",
    category: "Open Source",
    roleOrHonor: "5 Published Python Distributions",
    metric: "1,735 Automated Tests",
    badgeColor: "text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800",
  },
  {
    id: "opencv",
    name: "OpenCV University",
    category: "Academic Pedigree",
    roleOrHonor: "Computer Vision Bootcamp",
    metric: "100% Grade Certified",
    badgeColor: "text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800",
  },
];

export const BrandCredibilityStrip: React.FC = () => {
  return (
    <section
      aria-label="Industry Internships and Academic Pedigree"
      className="relative z-10 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md py-4 transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs"
        >
          {/* Header Title */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </span>
            <div>
              <span className="font-sans font-extrabold uppercase text-[11px] tracking-wider text-slate-900 dark:text-slate-100 block">
                Verified Enterprise &amp; Academic Pedigree
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                Industry Internships · Published Packages · Verified Credentials
              </span>
            </div>
          </div>

          {/* Badges Flow */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {BRANDS.map((brand, idx) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 px-3 py-1.5 shadow-2xs transition-all hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-sans font-bold text-slate-950 dark:text-white text-xs">
                    {brand.name}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-semibold ${brand.badgeColor}`}
                  >
                    {brand.roleOrHonor}
                  </span>
                </div>

                {brand.metric && (
                  <>
                    <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                    <span className="text-[11px] font-mono text-slate-700 dark:text-slate-300 font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {brand.metric}
                    </span>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
