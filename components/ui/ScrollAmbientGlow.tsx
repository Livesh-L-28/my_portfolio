"use client";

import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const ScrollAmbientGlow: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Smooth springs for buttery motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Transform coordinates as user scrolls
  const y1 = useTransform(smoothProgress, [0, 1], [40, 850]);
  const y2 = useTransform(smoothProgress, [0, 1], [150, -350]);
  const rotate1 = useTransform(smoothProgress, [0, 1], [0, 180]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.25, 0.95]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Orb 1: Indigo & Cyan dynamic ambient wash */}
      <motion.div
        style={{
          y: y1,
          rotate: rotate1,
          scale,
        }}
        className="absolute top-1/4 -left-32 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-indigo-500/12 via-sky-400/10 to-transparent blur-3xl opacity-75 dark:opacity-40"
      />

      {/* Orb 2: Amber & Emerald dynamic ambient wash */}
      <motion.div
        style={{
          y: y2,
          scale,
        }}
        className="absolute top-2/3 -right-32 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-amber-500/10 via-emerald-400/8 to-transparent blur-3xl opacity-70 dark:opacity-35"
      />
    </div>
  );
};
