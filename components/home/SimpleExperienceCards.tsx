"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, CheckCircle2, Building, ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

export const SimpleExperienceCards: React.FC = () => {
  return (
    <section id="experience" className="relative py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 text-xs font-mono text-amber-800 dark:text-amber-300 mb-3 shadow-xs font-semibold">
              <span>02</span>
              <span className="text-amber-500 dark:text-amber-600">{"//"}</span>
              <span>Commercial Industry Internships</span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Work Experience
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 font-sans leading-relaxed font-medium">
              Software engineering, machine learning pipelines, and spatial client systems built across 4 industry internships.
            </p>
          </div>

          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-400 shadow-2xs transition-all hover:translate-x-0.5 self-start sm:self-auto shrink-0"
          >
            <span>Full Timeline</span>
            <ArrowRight className="h-3.5 w-3.5 text-amber-500" />
          </Link>
        </motion.div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-6 flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-200 group hover:border-amber-300 dark:hover:border-amber-700/60 relative overflow-hidden"
            >
              {/* Subtle accent glow line on top of card */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div>
                {/* Header: Company & Period */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-lg bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                        <Building className="h-3.5 w-3.5" />
                      </div>
                      <h3 className="font-sans font-bold text-lg text-slate-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {exp.company}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400 pl-9">
                      <Briefcase className="h-3 w-3" />
                      <span>{exp.role}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold shrink-0">
                    <Calendar className="h-3 w-3 text-slate-400" />
                    <span>{exp.period}</span>
                  </span>
                </div>

                {/* Location & Type */}
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 mb-3.5 pl-9">
                  <MapPin className="h-3 w-3" />
                  <span>{exp.location}</span>
                  <span>•</span>
                  <span>{exp.type}</span>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed mb-4 font-normal">
                  {exp.summary}
                </p>

                {/* Top Achievements */}
                <div className="space-y-2 mb-5">
                  {exp.achievements.slice(0, 2).map((ach, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Stack & Linked Case Study Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {exp.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-mono text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {exp.technologies.length > 4 && (
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      +{exp.technologies.length - 4}
                    </span>
                  )}
                </div>

                {exp.projectsLinked && exp.projectsLinked.length > 0 && (
                  <Link
                    href={`/projects/${exp.projectsLinked[0]}`}
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-400 hover:underline shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

