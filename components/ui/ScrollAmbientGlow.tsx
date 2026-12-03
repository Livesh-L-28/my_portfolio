"use client";

import React from "react";

export const ScrollAmbientGlow: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none will-change-transform"
    >
      {/* Orb 1: Indigo & Cyan subtle ambient wash (hardware-accelerated, zero scroll redraws) */}
      <div
        className="absolute top-1/4 -left-32 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-indigo-500/10 via-sky-400/8 to-transparent blur-3xl opacity-60 dark:opacity-30 transform-gpu"
      />

      {/* Orb 2: Amber & Emerald subtle ambient wash */}
      <div
        className="absolute top-2/3 -right-32 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-amber-500/8 via-emerald-400/6 to-transparent blur-3xl opacity-60 dark:opacity-25 transform-gpu"
      />
    </div>
  );
};

