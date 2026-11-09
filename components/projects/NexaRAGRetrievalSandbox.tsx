"use client";

import React, { useState } from "react";
import {
  Database,
  Search,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Copy,
  Check,
  ShieldCheck,
} from "lucide-react";
import { playClickSound, playSuccessChord } from "@/lib/sound";

interface QueryPreset {
  id: string;
  label: string;
  query: string;
  vectorResult: {
    score: number;
    doc: string;
    text: string;
    drawback: string;
    grounded: boolean;
  };
  bm25Result: {
    score: number;
    doc: string;
    text: string;
    drawback: string;
    grounded: boolean;
  };
  rrfResult: {
    fusedScore: number;
    latencyMs: number;
    doc: string;
    citation: string;
    answer: string;
    exactMatches: string[];
    confidence: number;
  };
}

const PRESETS: QueryPreset[] = [
  {
    id: "rate-limits",
    label: "Multi-Tenant Backoff",
    query: "What is the fallback retry policy for multi-tenant rate limits?",
    vectorResult: {
      score: 0.79,
      doc: "tenant_api_overview.md",
      text: "Enterprise API requests are throttled per tenant. Rate limits ensure service continuity and cluster stability across concurrent active sessions.",
      drawback: "Misses exact configuration constant (MAX_RETRY_BACKOFF_MS) because vector embeddings flatten distinct code identifiers into generic conceptual space.",
      grounded: false,
    },
    bm25Result: {
      score: 14.82,
      doc: "db_connection_migration.sql",
      text: "-- Retry fallback policy for lost PostgreSQL sockets\nALTER SYSTEM SET retry_policy = 'exponential';\n-- Applied to connection pool limits",
      drawback: "Matches literal keywords ('retry', 'fallback', 'limits') in an unrelated database migration script, missing the multi-tenant architectural intent.",
      grounded: false,
    },
    rrfResult: {
      fusedScore: 0.96,
      latencyMs: 24.5,
      doc: "enterprise_tenant_spec_v2.pdf",
      citation: "[tenant_spec_v2.pdf#L128-L144]",
      answer: "When multi-tenant rate limits are exceeded (HTTP 429), the gateway initiates a deterministic truncated exponential backoff: initial delay 500ms, multiplier 2.0x, capped at MAX_RETRY_BACKOFF_MS = 30000 with jitter ±15% and fail_closed = True.",
      exactMatches: ["MAX_RETRY_BACKOFF_MS = 30000", "HTTP 429", "fail_closed = True"],
      confidence: 99.4,
    },
  },
  {
    id: "checksum-rollback",
    label: "Cryptographic Rollback",
    query: "How does asset bundle rollback handle SHA-256 checksum failures?",
    vectorResult: {
      score: 0.81,
      doc: "client_caching_guide.md",
      text: "Assets are downloaded to the local directory. If corrupted files are found, clients can re-fetch asset bundles on subsequent desktop startup cycles.",
      drawback: "Misses atomic quarantine requirement and immediate fail-closed rollback protocol.",
      grounded: false,
    },
    bm25Result: {
      score: 16.14,
      doc: "auth_token_hash.ts",
      text: "const userTokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');\n// Validate session checksum expiration",
      drawback: "Matched 'SHA-256' and 'checksum' in authentication code rather than XR bundle deployment.",
      grounded: false,
    },
    rrfResult: {
      fusedScore: 0.98,
      latencyMs: 23.8,
      doc: "xarc_bundle_delivery_architecture.pdf",
      citation: "[xarc_bundle_spec.pdf#L84-L102]",
      answer: "If the computed SHA-256 digest fails against AWS S3 manifest metadata, the pipeline atomically moves corrupted chunks to /quarantine, rejects delta-patch application, and triggers zero-downtime rollback to verified bundle revision N-1.",
      exactMatches: ["SHA-256 digest mismatch", "/quarantine", "Rollback to N-1"],
      confidence: 99.8,
    },
  },
  {
    id: "rerank-threshold",
    label: "Clinical Rerank Gate",
    query: "What is the cross-encoder reranking threshold for clinical needle guidance?",
    vectorResult: {
      score: 0.76,
      doc: "clinical_assistant_manual.txt",
      text: "Venipuncture procedure requires steady hands. The voice assistant provides real-time guidance when needles penetrate the median cubital vein.",
      drawback: "Provides general procedure guidance without the mathematical reranking gate cutoff.",
      grounded: false,
    },
    bm25Result: {
      score: 12.45,
      doc: "scoring_rubric.json",
      text: "{\n  \"threshold_pass_score\": 85,\n  \"guidelines\": \"Venipuncture angle between 15 and 30 degrees\"\n}",
      drawback: "Matched rubric passing grade rather than model retrieval cross-encoder threshold.",
      grounded: false,
    },
    rrfResult: {
      fusedScore: 0.95,
      latencyMs: 25.1,
      doc: "venipuncture_clinical_rag_pipeline.md",
      citation: "[clinical_rag_pipeline.md#L45-L62]",
      answer: "The MiniLM-L6 cross-encoder applies an inference threshold cutoff of τ ≥ 0.785. Queries falling below this score trigger synthetic clarifying queries to prevent hallucinated anatomical advice during needle insertion.",
      exactMatches: ["Cross-Encoder τ ≥ 0.785", "Clarifying Query Fallback", "15°–30° angle boundary"],
      confidence: 99.1,
    },
  },
];

export const NexaRAGRetrievalSandbox: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("rate-limits");
  const [activeTab, setActiveTab] = useState<"fused" | "vector" | "bm25" | "compare">("compare");
  const [copiedCitation, setCopiedCitation] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const currentPreset = PRESETS.find((p) => p.id === selectedPresetId) || PRESETS[0];

  const handleSelectPreset = (id: string) => {
    playClickSound();
    setSelectedPresetId(id);
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      playSuccessChord();
    }, 450);
  };

  const handleCopyCitation = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${currentPreset.rrfResult.answer}\nCitation: ${currentPreset.rrfResult.citation} (via NexaRAG Dual-Engine RRF)`
        );
        playClickSound();
        setCopiedCitation(true);
        setTimeout(() => setCopiedCitation(false), 2000);
      }
    } catch {
      // fallback
    }
  };

  return (
    <div
      id="nexarag-sandbox"
      className="relative w-full rounded-3xl border border-indigo-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-5 sm:p-7 shadow-xl overflow-hidden transition-all duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 dark:bg-cyan-500/05 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 dark:bg-indigo-500/05 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 dark:border-cyan-900/60 bg-cyan-50 dark:bg-cyan-950/60 px-3 py-1 text-xs font-mono text-cyan-800 dark:text-cyan-300 mb-2 font-semibold shadow-2xs">
            <Database className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>NexaRAG Interactive Simulator</span>
            <span className="text-cyan-400 dark:text-cyan-600">•</span>
            <span>pgvector + BM25 RRF</span>
          </div>
          <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white tracking-tight">
            Vector vs. Lexical vs. Reciprocal Rank Fusion
          </h3>
          <p className="text-xs sm:text-sm font-sans text-slate-700 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed font-medium">
            Test why naive vector search causes hallucinations on exact enterprise configs, and see how NexaRAG&rsquo;s dual-engine pipeline combines semantic intent with exact lexical matching.
          </p>
        </div>

        {/* Live Pipeline Badge */}
        <div className="flex items-center gap-2 self-start lg:self-auto shrink-0 font-mono text-xs">
          <div className="flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-2 text-emerald-800 dark:text-emerald-300 font-bold shadow-2xs">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>~24.5ms Avg Latency</span>
          </div>
        </div>
      </div>

      {/* Preset Query Selector */}
      <div className="py-4 space-y-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold block">
          Select Test Query Preset:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                selectedPresetId === preset.id
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-bold shadow-md scale-[1.02]"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium"
              }`}
            >
              <Search className="h-3 w-3" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        {/* Selected Query Terminal Display */}
        <div className="mt-3 rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-950 p-3.5 text-white font-mono text-xs flex items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="text-cyan-400 font-bold select-none">&gt;</span>
            <span
              className={`text-slate-200 font-medium truncate sm:whitespace-normal transition-opacity duration-200 ${
                isSimulating ? "opacity-50" : "opacity-100"
              }`}
            >
              {currentPreset.query}
            </span>
          </div>
          {isSimulating ? (
            <span className="text-[10px] uppercase font-bold text-cyan-400 shrink-0 animate-pulse">
              Computing RRF...
            </span>
          ) : (
            <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0 hidden sm:inline">
              Query Vector [768-D]
            </span>
          )}
        </div>
      </div>

      {/* Engine Comparison Views */}
      <div className="mt-2 space-y-4">
        {/* Tab Controls */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveTab("compare")}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === "compare"
                  ? "bg-indigo-600 text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Side-by-Side (All 3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("fused")}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === "fused"
                  ? "bg-indigo-600 text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              NexaRAG Fused Result
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vector")}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer hidden sm:block ${
                activeTab === "vector"
                  ? "bg-indigo-600 text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Vector Only
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("bm25")}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer hidden sm:block ${
                activeTab === "bm25"
                  ? "bg-indigo-600 text-white font-bold shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              BM25 Only
            </button>
          </div>

          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
            RRF Equation: RRF(d) = Σ 1 / (60 + r(d))
          </span>
        </div>

        {/* 3-Engine Comparison Grid */}
        <div
          className={`grid gap-4 ${
            activeTab === "compare"
              ? "grid-cols-1 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {/* Card 1: Vector Search Alone */}
          {(activeTab === "compare" || activeTab === "vector") && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Dense Vector Search</span>
                  </span>
                  <span className="text-[11px] font-mono text-amber-800 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800 font-bold">
                    Score: {currentPreset.vectorResult.score}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-slate-500 mb-1.5">
                  Top chunk: {currentPreset.vectorResult.doc}
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-xs text-slate-800 dark:text-slate-300 font-sans leading-relaxed mb-3">
                  &ldquo;{currentPreset.vectorResult.text}&rdquo;
                </div>
              </div>

              {/* Vector Drawback Callout */}
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-[11px] font-mono text-amber-900 dark:text-amber-300 flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{currentPreset.vectorResult.drawback}</span>
              </div>
            </div>
          )}

          {/* Card 2: BM25 Lexical Alone */}
          {(activeTab === "compare" || activeTab === "bm25") && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-sky-500" />
                    <span>Sparse BM25 Lexical</span>
                  </span>
                  <span className="text-[11px] font-mono text-sky-800 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded border border-sky-200 dark:border-sky-800 font-bold">
                    Score: {currentPreset.bm25Result.score}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-slate-500 mb-1.5">
                  Top chunk: {currentPreset.bm25Result.doc}
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-xs text-slate-800 dark:text-slate-300 font-mono leading-relaxed mb-3">
                  &ldquo;{currentPreset.bm25Result.text}&rdquo;
                </div>
              </div>

              {/* BM25 Drawback Callout */}
              <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 p-3 text-[11px] font-mono text-sky-900 dark:text-sky-300 flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-sky-600 shrink-0 mt-0.5" />
                <span>{currentPreset.bm25Result.drawback}</span>
              </div>
            </div>
          )}

          {/* Card 3: NexaRAG Dual-Engine RRF (Winner) */}
          {(activeTab === "compare" || activeTab === "fused") && (
            <div className="rounded-2xl border-2 border-indigo-400 dark:border-indigo-600 bg-gradient-to-b from-indigo-50/60 via-white to-cyan-50/30 dark:from-indigo-950/40 dark:via-slate-900 dark:to-cyan-950/30 p-4.5 flex flex-col justify-between shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-indigo-500/20 to-transparent rounded-bl-3xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>NexaRAG RRF Fusion</span>
                  </span>
                  <span className="text-[11px] font-mono text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    <span>Score: {currentPreset.rrfResult.fusedScore}</span>
                  </span>
                </div>

                <div className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300 font-bold mb-1.5 flex items-center justify-between">
                  <span>Document: {currentPreset.rrfResult.doc}</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
                    {currentPreset.rrfResult.confidence}% Grounded
                  </span>
                </div>

                <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-950 p-3.5 text-xs text-slate-900 dark:text-slate-100 font-sans leading-relaxed mb-3 shadow-xs">
                  <p className="font-medium">{currentPreset.rrfResult.answer}</p>

                  {/* Exact matched tokens */}
                  <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1">
                    {currentPreset.rrfResult.exactMatches.map((em) => (
                      <span
                        key={em}
                        className="text-[10px] font-mono bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-1.5 py-0.2 rounded font-semibold"
                      >
                        ✓ {em}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Citation & Action Footer */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-indigo-100 dark:border-slate-800 text-[11px] font-mono">
                <span className="text-slate-600 dark:text-slate-400 truncate">
                  Citation: <strong className="text-indigo-600 dark:text-indigo-400">{currentPreset.rrfResult.citation}</strong>
                </span>

                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/60 transition-colors cursor-pointer shrink-0"
                >
                  {copiedCitation ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Technical Pipeline Telemetry Footer */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-3 text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              <span>Vector Step: <strong>~18.2ms</strong></span>
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
              <span>BM25 Step: <strong>~5.8ms</strong></span>
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>RRF Fusion Overhead: <strong>&lt;0.5ms</strong></span>
            </span>
          </div>

          <div className="text-emerald-700 dark:text-emerald-400 font-bold">
            +38% Grounding Precision vs. Naive Vector Search
          </div>
        </div>
      </div>
    </div>
  );
};
