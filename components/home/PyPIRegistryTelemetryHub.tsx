/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import {
  Package,
  ExternalLink,
  Copy,
  Check,
  Activity,
  Download,
  Terminal,
} from "lucide-react";
import { PythonIcon } from "@/components/ui/Icons";
import { playClickSound, playSuccessChord } from "@/lib/sound";

interface TelemetryPackage {
  id: string;
  distName: string;
  importName: string;
  displayName: string;
  category: string;
  version: string;
  accentColor: string;
  borderColor: string;
  badgeVersionColor: string;
  installCmd: string;
  pypiUrl: string;
  statsUrl: string;
  pepyUrl: string;
  summary: string;
}

const TELEMETRY_PACKAGES: TelemetryPackage[] = [
  {
    id: "llmfirewall-core",
    distName: "llmfirewall-core",
    importName: "llmfirewall",
    displayName: "LLMFirewall Core",
    category: "In-Process Security",
    version: "v1.4.0",
    accentColor: "from-violet-500 to-indigo-600",
    borderColor: "hover:border-violet-400 dark:hover:border-violet-600",
    badgeVersionColor: "8b5cf6",
    installCmd: "pip install llmfirewall-core",
    pypiUrl: "https://pypi.org/project/llmfirewall-core/",
    statsUrl: "https://pypistats.org/packages/llmfirewall-core",
    pepyUrl: "https://pepy.tech/project/llmfirewall-core",
    summary: "Sub-millisecond prompt-injection defense & PII redaction layer.",
  },
  {
    id: "aireliability",
    distName: "aireliability",
    importName: "aireliability",
    displayName: "AI Reliability",
    category: "Deterministic Testing",
    version: "v1.4.0",
    accentColor: "from-emerald-500 to-teal-600",
    borderColor: "hover:border-emerald-400 dark:hover:border-emerald-600",
    badgeVersionColor: "10b981",
    installCmd: "pip install aireliability",
    pypiUrl: "https://pypi.org/project/aireliability/",
    statsUrl: "https://pypistats.org/packages/aireliability",
    pepyUrl: "https://pepy.tech/project/aireliability",
    summary: "Agent execution graph regression matrix with schema drift detection.",
  },
  {
    id: "aegis-resilience",
    distName: "aegis-resilience",
    importName: "aegis",
    displayName: "AEGIS Framework",
    category: "Incident Remediation",
    version: "v0.1.0",
    accentColor: "from-blue-500 to-indigo-600",
    borderColor: "hover:border-blue-400 dark:hover:border-blue-600",
    badgeVersionColor: "6366f1",
    installCmd: "pip install aegis-resilience",
    pypiUrl: "https://pypi.org/project/aegis-resilience/",
    statsUrl: "https://pypistats.org/packages/aegis-resilience",
    pepyUrl: "https://pepy.tech/project/aegis-resilience",
    summary: "Multi-tenant telemetry governor & causal incident tree isolation.",
  },
  {
    id: "logicfalcon",
    distName: "logicfalcon",
    importName: "logicfalcon",
    displayName: "LogicFalcon",
    category: "CLI • SDK • MCP",
    version: "v0.1.5",
    accentColor: "from-teal-500 to-cyan-600",
    borderColor: "hover:border-teal-400 dark:hover:border-teal-600",
    badgeVersionColor: "8b5cf6",
    installCmd: "pip install logicfalcon",
    pypiUrl: "https://pypi.org/project/logicfalcon/",
    statsUrl: "https://pypistats.org/packages/logicfalcon",
    pepyUrl: "https://pepy.tech/project/logicfalcon",
    summary: "AI engineering intelligence engine with Model Context Protocol.",
  },
  {
    id: "robust-adapt",
    distName: "robust-adapt",
    importName: "robust_adapt",
    displayName: "ROBUST-ADAPT",
    category: "Adaptive ML • CPU-First",
    version: "v1.0.0",
    accentColor: "from-amber-500 to-orange-600",
    borderColor: "hover:border-amber-400 dark:hover:border-amber-600",
    badgeVersionColor: "f59e0b",
    installCmd: "pip install robust-adapt",
    pypiUrl: "https://pypi.org/project/robust-adapt/",
    statsUrl: "https://pypistats.org/packages/robust-adapt",
    pepyUrl: "https://pepy.tech/project/robust-adapt",
    summary: "Adaptive streaming ML with concept drift detection and 8-bit LowMemoryAdamW.",
  },
];

export const PyPIRegistryTelemetryHub: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCmd = async (id: string, cmd: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(cmd);
        playClickSound();
        playSuccessChord();
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      }
    } catch {
      // fallback
    }
  };

  return (
    <div className="mb-14 rounded-3xl border border-indigo-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-5 sm:p-7 shadow-lg relative overflow-hidden transition-all">
      {/* Background radial accent */}
      <div className="absolute top-0 right-1/4 -z-10 h-64 w-64 rounded-full bg-indigo-500/08 dark:bg-indigo-500/05 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-emerald-500/08 dark:bg-emerald-500/05 blur-3xl pointer-events-none" />

      {/* Header telemetry status strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 shadow-2xs">
            <PythonIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-sans font-extrabold text-base sm:text-lg text-slate-950 dark:text-white tracking-tight">
                Live PyPI Package Registry Telemetry
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Feed</span>
              </span>
            </div>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-0.5">
              Maintainer: <a href="https://pypi.org/user/Livesh-L-28/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">@Livesh-L-28</a> · Fastly Global CDN Mirrors Active
            </p>
          </div>
        </div>

        {/* Aggregate KPI chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-slate-700 dark:text-slate-300 font-bold">
            <Package className="h-3.5 w-3.5 text-indigo-500" />
            <span>4 Public Wheels</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-slate-700 dark:text-slate-300 font-bold">
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
            <span>13 Production Releases</span>
          </div>
          <a
            href="https://pypi.org/user/Livesh-L-28/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1.5 text-indigo-700 dark:text-indigo-300 font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors cursor-pointer"
          >
            <span>Verify on PyPI</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* 4 Cards Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TELEMETRY_PACKAGES.map((pkg) => {
          const isCopied = copiedId === pkg.id;
          return (
            <div
              key={pkg.id}
              className={`rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/80 p-4.5 flex flex-col justify-between shadow-2xs transition-all duration-200 ${pkg.borderColor} hover:shadow-md group`}
            >
              <div>
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                    {pkg.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {pkg.version}
                  </span>
                </div>

                {/* Package Name */}
                <div className="mb-2">
                  <h4 className="font-sans font-bold text-sm text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {pkg.displayName}
                  </h4>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    <code>{pkg.distName}</code>
                  </div>
                </div>

                {/* Live Shields Badges */}
                <div className="space-y-1.5 my-3">
                  {/* Monthly downloads badge */}
                  <div className="flex items-center gap-1.5">
                    <a
                      href={pkg.statsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-85 transition-opacity"
                      title="View live monthly downloads on PyPIStats"
                    >
                      <img
                        src={`https://img.shields.io/pypi/dm/${pkg.distName}.svg?color=10b981&label=downloads/mo&style=flat-square`}
                        alt={`${pkg.distName} monthly downloads`}
                        className="h-4.5 rounded shadow-2xs"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  {/* PyPI Version & PePy total downloads badges */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <a
                      href={pkg.pypiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-85 transition-opacity"
                      title="View release on PyPI"
                    >
                      <img
                        src={`https://img.shields.io/pypi/v/${pkg.distName}.svg?label=PyPI&color=${pkg.badgeVersionColor}&style=flat-square`}
                        alt={`${pkg.distName} PyPI version`}
                        className="h-4.5 rounded shadow-2xs"
                        loading="lazy"
                      />
                    </a>

                    <a
                      href={pkg.pepyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:opacity-85 transition-opacity"
                      title="View all-time downloads on PePy"
                    >
                      <img
                        src={`https://img.shields.io/pepy/dt/${pkg.distName}.svg?color=6366f1&label=all-time&style=flat-square`}
                        alt={`${pkg.distName} total downloads`}
                        className="h-4.5 rounded shadow-2xs"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>

                <p className="text-[11px] font-sans text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">
                  {pkg.summary}
                </p>
              </div>

              {/* Quick Pip Command Button & PyPI Link */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => handleCopyCmd(pkg.id, pkg.installCmd)}
                  className="w-full flex items-center justify-between gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-2.5 py-1.5 text-[10px] font-mono text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  title={`Copy: ${pkg.installCmd}`}
                >
                  <div className="flex items-center gap-1 truncate">
                    <Terminal className="h-3 w-3 text-slate-400 shrink-0" />
                    <code className="truncate">{pkg.installCmd}</code>
                  </div>
                  {isCopied ? (
                    <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                  ) : (
                    <Copy className="h-3 w-3 text-slate-400 shrink-0" />
                  )}
                </button>

                <div className="flex items-center justify-between text-[10px] font-mono">
                  <a
                    href={pkg.pypiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <span>PyPI Project</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>

                  <a
                    href={pkg.statsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <Download className="h-2.5 w-2.5" />
                    <span>PyPIStats</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer verification notice */}
      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          <span>Distributed as pre-built universal wheels (<code>.whl</code>) and source distributions (<code>.tar.gz</code>)</span>
        </div>
        <div className="text-slate-500 dark:text-slate-400">
          Telemetry dynamically pulled via official PyPI Warehouse &amp; PePy APIs
        </div>
      </div>
    </div>
  );
};
