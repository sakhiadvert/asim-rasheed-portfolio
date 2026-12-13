"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  FileInput,
  FileOutput,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  StepForward,
  Zap,
} from "lucide-react";
import { PIPELINE_STAGES, type NewsroomMode } from "@/data/aiNewsroom";

interface PipelineSimulatorProps {
  mode: NewsroomMode;
}

const PHASE_COLORS: Record<string, string> = {
  Intelligence: "border-sky-500/35 bg-sky-500/10 text-sky-400",
  Editorial: "border-[#FF5500]/40 bg-[#FF5500]/12 text-[#FF5500]",
  Production: "border-violet-500/35 bg-violet-500/10 text-violet-400",
  Distribution: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
};

export function PipelineSimulator({ mode }: PipelineSimulatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const isBreaking = mode === "breaking";
  const currentStage = PIPELINE_STAGES[activeIndex];
  const progressPercent = Math.round(
    ((activeIndex + 1) / PIPELINE_STAGES.length) * 100
  );

  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = isBreaking ? 1350 : 1900;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= PIPELINE_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, isBreaking]);

  const handleSelectStage = (index: number) => {
    setIsPlaying(false);
    setActiveIndex(index);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && activeIndex >= PIPELINE_STAGES.length - 1) {
      setActiveIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveIndex(0);
  };

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
      {/* Simulator Controls Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
              INTERACTIVE PIPELINE SIMULATOR
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                isBreaking
                  ? "border-[#FF5500]/50 bg-[#FF5500]/15 text-[#FF5500]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
              }`}
            >
              {isBreaking && <Zap className="h-3 w-3" aria-hidden="true" />}
              <span>
                {isBreaking
                  ? "Breaking Fast-Track Active"
                  : "Standard News Flow Active"}
              </span>
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
            13-Stage Autonomous Newsroom Workflow
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Click any stage node or launch the live simulation to inspect AI
            agents, verification gates, and stage outputs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(255,85,0,0.3)] transition-all hover:bg-[#e34b00] active:scale-[0.98] sm:text-sm"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause Simulation</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>
                  {activeIndex >= PIPELINE_STAGES.length - 1
                    ? "Replay Live Pipeline"
                    : "Simulate Live Pipeline"}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNextStep}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
          >
            <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset pipeline simulation to stage 1"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live Progress Bar */}
      <div className="mt-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <span>
            Stage {currentStage.code} of 13 • {currentStage.phase} Phase
          </span>
          <span className="text-[#FF5500]">{progressPercent}% Complete</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
          <motion.div
            className="h-full rounded-full bg-[#FF5500]"
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          />
        </div>
      </div>

      {/* Interactive 13-Stage Node Map */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
        {PIPELINE_STAGES.map((stage, index) => {
          const isCurrent = index === activeIndex;
          const isCompleted = index < activeIndex;
          const isHumanGate = stage.id === 7;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleSelectStage(index)}
              aria-current={isCurrent ? "step" : undefined}
              className={`group relative flex flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-200 ${
                isCurrent
                  ? "border-[#FF5500] bg-[#FF5500]/12 shadow-[0_8px_24px_rgba(255,85,0,0.2)]"
                  : isCompleted
                    ? "border-emerald-500/35 bg-[var(--bg)] hover:border-[#FF5500]/60"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isCurrent
                      ? "text-[#FF5500]"
                      : isCompleted
                        ? "text-emerald-500"
                        : "text-[var(--text-muted)]"
                  }`}
                >
                  {stage.code}
                </span>
                {isCurrent ? (
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5500] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
                  </span>
                ) : isCompleted ? (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-500"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-3 w-3 text-[var(--text-muted)] opacity-45 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="mt-2">
                <p className="text-xs font-semibold leading-snug text-[var(--text)]">
                  {stage.title}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-1">
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {isHumanGate ? "HUMAN GATE" : stage.phase}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Stage Inspector Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentStage.id}-${mode}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FF5500] px-3 py-1 font-mono text-[11px] font-bold text-white">
                  STAGE {currentStage.code}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                    PHASE_COLORS[currentStage.phase] ?? ""
                  }`}
                >
                  {currentStage.phase} Phase
                </span>
                {currentStage.id === 7 && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-400">
                    Human-in-the-Loop Gate
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text)]">
                {currentStage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {currentStage.summary}
              </p>
            </div>

            {/* Stage Timing SLA */}
            <div className="shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:min-w-[220px]">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>
                  {isBreaking ? "Breaking SLA" : "Standard Timing"}
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-[var(--text)]">
                {isBreaking
                  ? currentStage.breakingTiming
                  : currentStage.standardTiming}
              </p>
              {isBreaking && (
                <p className="mt-1 text-[11px] leading-snug text-[#FF5500]">
                  {currentStage.breakingNote}
                </p>
              )}
            </div>
          </div>

          {/* 4 Structured Stage Detail Cards */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                <Bot className="h-4 w-4" aria-hidden="true" />
                <span>AI Agents Involved</span>
              </div>
              <ul className="mt-3 space-y-2">
                {currentStage.agents.map((agent) => (
                  <li
                    key={agent}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)]"
                  >
                    {agent}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <FileInput className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>Inputs</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text)]">
                {currentStage.inputs.map((input) => (
                  <li key={input} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                    <span>{input}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <ShieldCheck
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
                <span>Verification Checks</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text)]">
                {currentStage.checks.map((check) => (
                  <li key={check} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                <FileOutput className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>Outputs</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[var(--text)]">
                {currentStage.outputs.map((output) => (
                  <li
                    key={output}
                    className="rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1.5 font-medium text-[var(--text)]"
                  >
                    {output}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
