"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Compass,
  Radio,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import { EditorialCheckpointDemo } from "@/components/newsroom/EditorialCheckpointDemo";
import { PipelineSimulator } from "@/components/newsroom/PipelineSimulator";
import { PlatformAdaptationSwitcher } from "@/components/newsroom/PlatformAdaptationSwitcher";
import { CategoriesAndCapabilities } from "@/components/newsroom/CategoriesAndCapabilities";
import {
  FLAGSHIP_METRICS,
  OPERATOR_CALLOUT,
  type NewsroomMode,
} from "@/data/aiNewsroom";

export function AiDigitalNewsroomClient() {
  const [mode, setMode] = useState<NewsroomMode>("breaking");
  const isBreaking = mode === "breaking";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Bar Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] sm:text-sm"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/40 bg-[#FF5500]/12 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF5500]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5500]" />
            <span>FLAGSHIP CASE STUDY</span>
          </span>
        </div>
      </div>

      {/* Hero Header & Project Vision Callout */}
      <section className="relative mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,85,0,0.2) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-studio-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                <Sparkles className="h-3 w-3 text-[#FF5500]" aria-hidden="true" />
                <span>AI &amp; Hybrid Flagship System</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF5500]">
                Interactive Architecture Walkthrough
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              AI-Powered Digital Newsroom
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#FF5500] sm:text-sm">
              End-to-End AI News Intelligence, Editorial &amp; Multimedia
              Automation System
            </p>

            {/* Signature Solo-Operator Value Proposition Callout */}
            <div className="mt-5 rounded-2xl border border-[#FF5500]/40 border-l-4 border-l-[#FF5500] bg-gradient-to-r from-[#FF5500]/14 via-[#FF5500]/6 to-transparent p-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF5500] text-white shadow-[0_8px_20px_rgba(255,85,0,0.32)]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-bold leading-snug text-[var(--text)] sm:text-xl">
                    {OPERATOR_CALLOUT.headline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {OPERATOR_CALLOUT.subline}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Designed to unify broadcast-grade visual journalism with modern AI
              agent orchestration. The platform continuously monitors global
              feeds across 11+ categories, cross-verifies claims across
              independent sources, routes drafts through a mandatory
              Human-in-the-Loop editor checkpoint, and renders multi-aspect
              video, graphics, and voice-overs for 6–8 social channels.
            </p>

            {/* Metric Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {FLAGSHIP_METRICS.map((metric) => {
                const isOperatorBadge = metric === OPERATOR_CALLOUT.badge;
                return (
                  <span
                    key={metric}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs ${
                      isOperatorBadge
                        ? "border-[#FF5500]/60 bg-[#FF5500]/14 font-bold text-[#FF5500] shadow-[0_4px_14px_rgba(255,85,0,0.16)]"
                        : "border-[var(--border)] bg-[var(--bg)] font-medium text-[var(--text)]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isOperatorBadge
                          ? "animate-pulse bg-[#FF5500]"
                          : "bg-[#FF5500]"
                      }`}
                    />
                    <span>{metric}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right: Project Vision Callout */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#FF5500]/35 bg-[var(--bg)] p-6 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5500]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Project Vision</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text)] sm:text-base">
                &ldquo;Accelerate newsroom speed without surrendering
                journalistic truth, visual craft, or human editorial judgment.&rdquo;
              </p>
              <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
                <div className="flex items-center justify-between">
                  <span>Operation Model</span>
                  <span className="font-mono font-semibold text-[#FF5500]">
                    {OPERATOR_CALLOUT.badge}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Architecture</span>
                  <span className="font-mono font-semibold text-[var(--text)]">
                    13-Stage Orchestration
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Verification Guardrail</span>
                  <span className="font-mono font-semibold text-[var(--text)]">
                    Multi-Source + Human Gate
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Media Output</span>
                  <span className="font-mono font-semibold text-[var(--text)]">
                    16:9 • 9:16 • 1:1 + Voice
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Mode Switcher ("Breaking News Mode" vs "Standard News Flow") */}
      <section
        aria-label="Newsroom routing mode switcher"
        className="mt-8 rounded-3xl border border-[#FF5500]/35 bg-[var(--surface)] p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5500]">
              SYSTEM ROUTING MODE SWITCHER
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-[var(--text)] sm:text-xl">
              Toggle Pipeline Priority &amp; Verification Behavior
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Newsroom operational mode"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isBreaking}
              onClick={() => setMode("breaking")}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isBreaking
                  ? "text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {isBreaking && (
                <motion.span
                  layoutId="newsroom-mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#FF5500] shadow-[0_6px_18px_rgba(255,85,0,0.34)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Breaking News Mode</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isBreaking}
              onClick={() => setMode("standard")}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                !isBreaking
                  ? "text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {!isBreaking && (
                <motion.span
                  layoutId="newsroom-mode-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#FF5500] shadow-[0_6px_18px_rgba(255,85,0,0.34)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Standard News Flow</span>
              </span>
            </button>
          </div>
        </div>

        {/* Live Mode Telemetry Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="mt-4 grid gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Priority Routing</span>
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                {isBreaking
                  ? "Preempts evergreen queues; allocates dedicated fast-render nodes immediately."
                  : "Balanced beat scoring scheduled across optimal audience timezones."}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verification Protocol</span>
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                {isBreaking
                  ? "Parallel 2+ tier-1 wire corroboration with strict confirmed-facts-only lock + 1-click editor sign-off."
                  : "Deep 3+ independent source synthesis enriched with longitudinal AI Newsroom Memory."}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Publishing Cadence</span>
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                {isBreaking
                  ? "Bypass scheduling hold -> instant X, Shorts, Reels & flash alert dispatch (< 3 min)."
                  : "Synchronized multi-format drop (16:9 documentary + 9:16 cuts + 1:1 carousels)."}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Main Interactive Sections */}
      <div className="mt-10 space-y-10">
        <PipelineSimulator mode={mode} />
        <EditorialCheckpointDemo mode={mode} />
        <PlatformAdaptationSwitcher />
        <CategoriesAndCapabilities />
      </div>

      {/* Bottom CTA Strip */}
      <section className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
              CUSTOM AI PRODUCTION SYSTEMS
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              Interested in AI-Driven Editorial &amp; Visual Automation?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Let&apos;s discuss how multi-agent media orchestration, motion
              templates, and Human-in-the-Loop creative workflows can scale your
              team&apos;s output.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,85,0,0.3)] transition-all hover:bg-[#e34b00]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex flex-col items-start">
              <a
                href="https://www.youtube.com/@AlbatrossFeed"
                target="_blank"
                rel="noopener noreferrer"
                className="group/yt inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121215] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#FF5500]"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>Watch Daily AI Videos</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover/yt:translate-x-0.5 group-hover/yt:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                PUBLISHED DAILY ON @ALBATROSSFEED • YOUTUBE
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-3.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
