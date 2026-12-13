"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  UserCheck,
  XCircle,
} from "lucide-react";
import type { NewsroomMode } from "@/data/aiNewsroom";

interface EditorialCheckpointDemoProps {
  mode: NewsroomMode;
}

type ReviewStatus = "pending" | "approved" | "revision";

const REVISION_PRESETS = [
  "Tighten Opening Hook",
  "Verify Secondary Quote",
  "Add Historical Context",
  "Adjust Neutrality Tone",
];

const VERIFIED_SOURCES = [
  { name: "National Regulatory Bulletin", status: "Primary Citation Verified" },
  { name: "Wire Agency Feed #01", status: "Corroborated (Timestamps Match)" },
  { name: "Wire Agency Feed #02", status: "Figures Cross-Checked" },
  { name: "AI Newsroom Memory", status: "Linked Prior Policy Timeline" },
];

export function EditorialCheckpointDemo({
  mode,
}: EditorialCheckpointDemoProps) {
  const [status, setStatus] = useState<ReviewStatus>("pending");
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Tighten Opening Hook",
  ]);
  const [draftVersion, setDraftVersion] = useState<1 | 2>(1);

  const isBreaking = mode === "breaking";

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleRerunDraft = () => {
    setDraftVersion(2);
    setStatus("pending");
  };

  const headline = isBreaking
    ? draftVersion === 2
      ? "FLASH UPDATE: National Grid Authority Activates Phase-2 Peak Tariff Relief Across 4 Metro Zones"
      : "BREAKING: Authorities Announce Emergency Tariff Adjustment Across Major Regional Grids"
    : draftVersion === 2
      ? "Grid Reform Explained: How Phase-2 Metering Rules Reshape Household Energy Costs in 2026"
      : "Regional Energy Policy Shifts Toward Smart Metering and Tiered Peak Tariffs";

  const scriptExcerpt = isBreaking
    ? draftVersion === 2
      ? "Confirmed within the last 12 minutes across three official bulletins: residential peak surcharges in four metro zones are suspended immediately for 60 days while automated smart-meter calibrations take effect."
      : "Official bulletins confirm an immediate revision to peak-hour grid charges starting tonight, impacting commercial and residential meters across four metropolitan distribution zones."
    : draftVersion === 2
      ? "Across three independent regulatory filings released this morning, energy planners outlined a 180-day transition to dynamic metering—building on the July pilot program tracked in our newsroom archive."
      : "New regulatory filings detail a phased transition toward dynamic smart metering, shifting how utility providers calculate peak-demand pricing over the next two quarters.";

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-center">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
            STAGE 07 // HUMAN-IN-THE-LOOP CHECKPOINT
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
            Interactive Editorial Approval Gate
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            No story enters multimedia rendering or social publishing without
            explicit editorial sign-off. Test the Approve or Request Revision
            loop below.
          </p>
        </div>

        {/* Live Status Pill */}
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
              status === "approved"
                ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-500"
                : status === "revision"
                  ? "border-amber-500/40 bg-amber-500/12 text-amber-500"
                  : "border-[#FF5500]/40 bg-[#FF5500]/12 text-[#FF5500]"
            }`}
          >
            {status === "approved" && (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Approved • Routed to Stage 08</span>
              </>
            )}
            {status === "revision" && (
              <>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>Revision Loop • Stage 06</span>
              </>
            )}
            {status === "pending" && (
              <>
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>Awaiting Editor Decision</span>
              </>
            )}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: AI Draft Script & Editorial Controls */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text)]">
                  STORY #NR-2048
                </span>
                <span className="rounded-full border border-[#FF5500]/35 bg-[#FF5500]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                  {isBreaking ? "Breaking Priority" : "National / Business"}
                </span>
                {draftVersion === 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-500">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>v2 AI Re-Draft</span>
                  </span>
                )}
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Confidence: 98.4%
              </span>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                AI-Generated Broadcast Headline
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[var(--text)] sm:text-xl">
                {headline}
              </h3>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5500]">
                Voice-Over / Anchor Script Excerpt
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                &ldquo;{scriptExcerpt}&rdquo;
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setStatus("approved")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  status === "approved"
                    ? "bg-emerald-600 text-white shadow-[0_8px_22px_rgba(16,185,129,0.3)]"
                    : "bg-[#FF5500] text-white shadow-[0_8px_22px_rgba(255,85,0,0.28)] hover:bg-[#e34b00]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "approved"
                    ? "Approved for Production"
                    : "Approve Story"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStatus("revision")}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  status === "revision"
                    ? "border-amber-500 bg-amber-500/15 text-amber-500"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-amber-500 hover:text-amber-500"
                }`}
              >
                <XCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Revision</span>
              </button>

              {(status !== "pending" || draftVersion === 2) && (
                <button
                  type="button"
                  onClick={() => {
                    setStatus("pending");
                    setDraftVersion(1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Demo</span>
                </button>
              )}
            </div>

            {/* Interactive State Feedback Drawer */}
            <AnimatePresence mode="wait">
              {status === "approved" && (
                <motion.div
                  key="approved-box"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4"
                >
                  <div className="flex items-start gap-3">
                    <FileCheck2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-emerald-500">
                        Editorial Sign-Off Locked
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text)]">
                        Story packet signed and dispatched automatically to{" "}
                        <strong>Stage 08 (Graphics &amp; Video Production)</strong>{" "}
                        and <strong>Stage 09 (Neural Voice-Over)</strong>.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === "revision" && (
                <motion.div
                  key="revision-box"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-amber-500">
                    Select Revision Instructions for Stage 06 Writer Agent
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {REVISION_PRESETS.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            active
                              ? "border-amber-500 bg-amber-500 text-black"
                              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-amber-500/60"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {selectedTags.length} feedback{" "}
                      {selectedTags.length === 1 ? "directive" : "directives"}{" "}
                      queued
                    </span>
                    <button
                      type="button"
                      onClick={handleRerunDraft}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#e34b00]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Re-Run AI Draft (Stage 06)</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Multi-Source Fact-Check Ledger */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-emerald-500">
                  FACT-CHECK VALIDATION LEDGER
                </span>
                <ShieldAlert
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Sources Verified
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[var(--text)]">
                    4 / 4
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Hallucination Risk
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-emerald-500">
                    0.0%
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {VERIFIED_SOURCES.map((source) => (
                  <li
                    key={source.name}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[var(--text)]">
                        {source.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {source.status}
                      </p>
                    </div>
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
              Automated Gate Rule: Every named entity, numeric figure, and
              timeline date is mapped to a verifiable source hash before human
              review.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
