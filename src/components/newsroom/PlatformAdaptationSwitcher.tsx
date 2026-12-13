"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Captions,
  Clock,
  Hash,
  Monitor,
  Share2,
  Smartphone,
  Square,
  Volume2,
} from "lucide-react";
import { PLATFORM_FORMATS } from "@/data/aiNewsroom";

export function PlatformAdaptationSwitcher() {
  const [activeId, setActiveId] = useState<"youtube" | "shorts" | "social">(
    "youtube"
  );

  const activeFormat =
    PLATFORM_FORMATS.find((f) => f.id === activeId) ?? PLATFORM_FORMATS[0];

  const getTabIcon = (id: "youtube" | "shorts" | "social") => {
    if (id === "youtube") return Monitor;
    if (id === "shorts") return Smartphone;
    return Square;
  };

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
      {/* Header + Tabs */}
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
            MULTI-PLATFORM OUTPUT ADAPTER
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
            One Verified Story → 6–8 Native Platform Formats
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            Switch between output pipelines to inspect how duration, aspect
            ratio, AI voice-over, captions, and copy adapt automatically.
          </p>
        </div>

        {/* Interactive Format Tabs */}
        <div
          role="tablist"
          aria-label="Multi-platform output formats"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-1.5 sm:inline-flex sm:rounded-full"
        >
          {PLATFORM_FORMATS.map((fmt) => {
            const isActive = fmt.id === activeId;
            const Icon = getTabIcon(fmt.id);
            return (
              <button
                key={fmt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(fmt.id)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="platform-format-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FF5500] shadow-[0_6px_18px_rgba(255,85,0,0.3)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{fmt.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Stage + Spec Breakdown */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFormat.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 grid items-center gap-8 lg:grid-cols-12"
        >
          {/* Left: Visual Aspect Ratio Frame Preview */}
          <div className="flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 lg:col-span-6">
            <div
              className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#FF5500]/40 bg-[#121212] p-5 text-white shadow-2xl ${
                activeFormat.id === "youtube"
                  ? "aspect-video max-w-lg"
                  : activeFormat.id === "shorts"
                    ? "aspect-[9/16] max-w-[240px]"
                    : "aspect-square max-w-[330px]"
              }`}
            >
              {/* Subtle Studio Glow Inside Mockup */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,85,0,0.38) 0%, transparent 70%)",
                }}
              />

              {/* Top Overlay Bar */}
              <div className="relative flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                  <span>{activeFormat.aspectLabel}</span>
                </span>
                <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-[9px] text-white/85">
                  {activeFormat.duration}
                </span>
              </div>

              {/* Center Simulated Broadcast Visual */}
              <div className="relative my-auto py-3">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#FF5500]">
                  <span>
                    {activeFormat.id === "youtube"
                      ? "2D / 3D EXPLAINER SCENE"
                      : activeFormat.id === "shorts"
                        ? "SAFE-ZONE VERTICAL CUT"
                        : "EDITORIAL CAROUSEL SLIDE 01/04"}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white sm:text-base">
                  {activeFormat.sampleTitle}
                </p>

                {/* Simulated Audio Equalizer */}
                <div className="mt-3 flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                  <div className="flex items-end gap-1">
                    {[10, 18, 13, 22, 14, 19, 11].map((h, idx) => (
                      <motion.span
                        key={idx}
                        animate={{ height: [h * 0.5, h, h * 0.65] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: idx * 0.1,
                        }}
                        className="w-1 rounded-full bg-[#FF5500]"
                        style={{ height: h }}
                      />
                    ))}
                  </div>
                  <span className="ml-1 font-mono text-[9px] text-white/70">
                    AI VOICE + UNDERSCORE
                  </span>
                </div>
              </div>

              {/* Bottom Simulated Kinetic Caption Bar */}
              <div className="relative rounded-xl border border-white/15 bg-black/75 px-3 py-2 backdrop-blur-md">
                <p className="font-mono text-[10px] leading-snug text-white/95">
                  <span className="font-bold text-[#FF5500]">[CAPTION]:</span>{" "}
                  Verified across 4 primary sources — rolling out immediately.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Structured Adaptation Parameters */}
          <div className="space-y-4 lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                  <span>Runtime &amp; Format</span>
                </div>
                <p className="mt-1.5 font-display text-lg font-bold text-[var(--text)]">
                  {activeFormat.duration}
                </p>
                <p className="font-mono text-[11px] text-[#FF5500]">
                  {activeFormat.aspectLabel}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Share2 className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                  <span>Target Platforms</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeFormat.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text)]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                Visual Direction &amp; Motion Template
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text)]">
                {activeFormat.visualStyle}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Volume2
                    className="h-3.5 w-3.5 text-[#FF5500]"
                    aria-hidden="true"
                  />
                  <span>AI Voice &amp; Music</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]">
                  {activeFormat.audioVoiceover}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Captions
                    className="h-3.5 w-3.5 text-[#FF5500]"
                    aria-hidden="true"
                  />
                  <span>Captions &amp; Copy</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]">
                  {activeFormat.captionsStyle}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Hash className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                  <span>Auto-Generated Distribution Copy &amp; Tags</span>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text)]">
                {activeFormat.sampleCopy}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeFormat.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#FF5500]/30 bg-[#FF5500]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FF5500]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
