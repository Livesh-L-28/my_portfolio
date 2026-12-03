"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { playClickSound } from "@/lib/sound";

const SECTIONS = [
  { id: "profile", label: "Profile", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "projects", label: "Projects", num: "03" },
  { id: "packages", label: "Packages", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
];

export const ScrollProgressTracker: React.FC = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<string>("profile");
  const [hasScrolled, setHasScrolled] = useState<boolean>(false);
  const percentRef = React.useRef<HTMLSpanElement>(null);
  const hasScrolledRef = React.useRef<boolean>(false);

  useEffect(() => {
    // Direct DOM write to avoid continuous React re-renders on active scrolling
    const unsubProgress = scrollYProgress.on("change", (v) => {
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(v * 100)}%`;
      }
    });

    const unsubY = scrollY.on("change", (latest) => {
      const scrolled = latest > 50;
      if (scrolled !== hasScrolledRef.current) {
        hasScrolledRef.current = scrolled;
        setHasScrolled(scrolled);
      }
    });

    return () => {
      unsubProgress();
      unsubY();
    };
  }, [scrollYProgress, scrollY]);

  // Track active section via IntersectionObserver with minimal threshold churn
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          setActiveSection((prev) => (prev !== entry.target.id ? entry.target.id : prev));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "-20% 0px -50% 0px",
      threshold: [0.25, 0.5],
    });

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 1. Slim Top Glowing Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none h-[3.5px] bg-slate-200/20 dark:bg-slate-800/30">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 origin-left"
          style={{ scaleX }}
        />
        {/* Glowing Head of the progress line */}
        <div
          className={`absolute top-0 right-0 h-full w-24 bg-gradient-to-r from-transparent to-white/90 blur-xs transition-opacity duration-300 ${
            hasScrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* 2. Floating Section Spy Dock (Ultra-Wide Desktops Only to prevent crowding content) */}
      <aside
        aria-label="Page navigation"
        className={`fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end gap-3 pointer-events-auto select-none transition-opacity duration-300 ${
          hasScrolled ? "opacity-100" : "opacity-40 hover:opacity-100"
        }`}
      >
        <div className="flex flex-col items-end gap-2 p-2 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-lg shadow-black/5">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-label={`Jump to ${sec.label}`}
                className="group relative flex items-center justify-end gap-2.5 py-1 px-1.5 cursor-pointer outline-hidden"
              >
                {/* Expanding Tooltip / Label */}
                <span
                  className={`font-mono text-[11px] font-bold transition-all duration-200 rounded-md px-2 py-0.5 whitespace-nowrap ${
                    isActive
                      ? "opacity-100 translate-x-0 bg-indigo-600 text-white shadow-xs"
                      : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800"
                  }`}
                >
                  <span className="text-[9px] opacity-75 mr-1">{sec.num}</span>
                  {sec.label}
                </span>

                {/* Animated Dot Indicator */}
                <div className="relative flex items-center justify-center h-4 w-4">
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-full bg-indigo-500/25 dark:bg-indigo-400/25 ring-1 ring-indigo-400/50"
                    />
                  )}
                  <div
                    className={`rounded-full transition-all duration-200 ${
                      isActive
                        ? "h-2.5 w-2.5 bg-indigo-600 dark:bg-indigo-400 ring-2 ring-indigo-300 dark:ring-indigo-700 scale-110"
                        : "h-1.5 w-1.5 bg-slate-400 dark:bg-slate-600 group-hover:h-2 group-hover:w-2 group-hover:bg-slate-600 dark:group-hover:bg-slate-400"
                    }`}
                  />
                </div>
              </button>
            );
          })}

          {/* Reading progress percentage - updated via direct DOM ref */}
          <div className="pt-1 mt-1 border-t border-slate-200/80 dark:border-slate-800/80 w-full flex justify-center">
            <span
              ref={percentRef}
              className="text-[9px] font-mono font-bold text-slate-600 dark:text-slate-400"
            >
              0%
            </span>
          </div>
        </div>
      </aside>
    </>
  );
};

