"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Brain,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Radar,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tv,
  Zap,
} from "lucide-react";
import {
  ADVANCED_FEATURES,
  CORE_CAPABILITIES,
  NEWS_CATEGORIES,
} from "@/data/aiNewsroom";

type PriorityFilter = "ALL" | "CRITICAL" | "HIGH" | "STANDARD";

const PRIORITY_FILTERS: PriorityFilter[] = [
  "ALL",
  "CRITICAL",
  "HIGH",
  "STANDARD",
];

const FEATURE_ICONS = [Brain, RefreshCw, Zap, Globe, Layers, ShieldCheck];

export function CategoriesAndCapabilities() {
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("ALL");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    NEWS_CATEGORIES[0].id
  );
  const [activeCapabilityId, setActiveCapabilityId] = useState<string>(
    CORE_CAPABILITIES[0].id
  );
  const [activeAdvancedId, setActiveAdvancedId] = useState<string>(
    ADVANCED_FEATURES[0].id
  );

  const filteredCategories = useMemo(() => {
    if (priorityFilter === "ALL") return NEWS_CATEGORIES;
    return NEWS_CATEGORIES.filter((c) => c.priorityLevel === priorityFilter);
  }, [priorityFilter]);

  const activeCategory =
    filteredCategories.find((c) => c.id === selectedCategoryId) ??
    filteredCategories[0] ??
    NEWS_CATEGORIES[0];

  const activeCapability =
    CORE_CAPABILITIES.find((cap) => cap.id === activeCapabilityId) ??
    CORE_CAPABILITIES[0];

  return (
    <div className="space-y-10">
      {/* 1. Interactive 11 News Categories */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
              11+ EDITORIAL BEATS &amp; TAXONOMY
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              Interactive News Categories
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
              Filter by urgency tier and click any beat to inspect its source
              feeds, verification strictness, and visual packaging template.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter news categories by priority level"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] p-1.5"
          >
            {PRIORITY_FILTERS.map((filter) => {
              const active = priorityFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setPriorityFilter(filter);
                    const nextList =
                      filter === "ALL"
                        ? NEWS_CATEGORIES
                        : NEWS_CATEGORIES.filter(
                            (c) => c.priorityLevel === filter
                          );
                    if (
                      nextList.length > 0 &&
                      !nextList.some((c) => c.id === selectedCategoryId)
                    ) {
                      setSelectedCategoryId(nextList[0].id);
                    }
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "bg-[#FF5500] text-white"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clickable Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filteredCategories.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategoryId(category.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? "border-[#FF5500] bg-[#FF5500] text-white shadow-[0_8px_20px_rgba(255,85,0,0.28)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[#FF5500]/60"
                }`}
              >
                {category.priorityLevel === "CRITICAL" && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected ? "bg-white" : "bg-[#FF5500]"
                    }`}
                  />
                )}
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Detail Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-6 grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5500]">
                Beat &amp; Priority
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-[var(--text)]">
                {activeCategory.name}
              </h3>
              <span className="mt-2 inline-block rounded-full border border-[#FF5500]/35 bg-[#FF5500]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF5500]">
                {activeCategory.priorityLevel} QUEUE
              </span>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Monitored Sources
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]">
                {activeCategory.sources}
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Verification &amp; Template
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]">
                {activeCategory.verificationProfile}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                Kit: {activeCategory.visualTemplate}
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Primary Channels
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]">
                {activeCategory.sampleAngle}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {activeCategory.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="rounded-md bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 2. 7 Core Capabilities Interactive Architecture */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="border-b border-[var(--border)] pb-6">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
            SYSTEM ARCHITECTURE • 7 CORE CAPABILITIES
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
            End-to-End Capability Matrix
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-muted)]">
            Select any architectural layer to explore its automated workflows,
            verification safeguards, and production telemetry.
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left Tab Selector List (All 7 Core Capabilities) */}
          <div
            role="tablist"
            aria-label="Core Newsroom Capabilities"
            className="flex flex-col gap-2 lg:col-span-5"
          >
            {CORE_CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeCapability.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCapabilityId(cap.id)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#FF5500] bg-[#FF5500]/12 shadow-[0_6px_20px_rgba(255,85,0,0.16)]"
                      : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                        isSelected ? "text-[#FF5500]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {cap.code}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--text)]">
                      {cap.title}
                    </p>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      isSelected ? "bg-[#FF5500]" : "bg-[var(--border-strong)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Capability Inspector */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FF5500]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#FF5500]">
                      {activeCapability.code}
                    </span>
                    <Radar
                      className="h-5 w-5 text-[#FF5500]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[var(--text)]">
                    {activeCapability.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#FF5500]">
                    {activeCapability.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {activeCapability.description}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Key Operational Modules
                    </p>
                    {activeCapability.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5500]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5">
                  {activeCapability.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {metric.label}
                      </p>
                      <p className="mt-1 font-display text-lg font-extrabold text-[var(--text)] sm:text-xl">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Advanced Features Showcase (6 Interactive Cards) */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5500]">
              INTELLIGENT DIFFERENTIATORS
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              6 Advanced System Capabilities
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            <Cpu className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
            <span>Click any card to inspect live system behavior</span>
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANCED_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] ?? Sparkles;
            const isActive = feature.id === activeAdvancedId;

            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => setActiveAdvancedId(feature.id)}
                className={`group flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-[#FF5500] bg-[var(--bg)] shadow-[0_12px_30px_rgba(255,85,0,0.16)]"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[#FF5500]/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5500]">
                      {feature.code}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "border-[#FF5500] bg-[#FF5500] text-white"
                          : "border-[var(--border)] bg-[var(--surface)] text-[#FF5500]"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text)]">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {feature.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3.5">
                  <div
                    className={`rounded-xl border p-3 transition-colors ${
                      isActive
                        ? "border-[#FF5500]/35 bg-[#FF5500]/10"
                        : "border-[var(--border)] bg-[var(--surface)]"
                    }`}
                  >
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FF5500]">
                      <Activity className="h-3 w-3" aria-hidden="true" />
                      <span>System Example</span>
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--text)]">
                      {feature.liveExample}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <Tv className="h-3 w-3 text-[#FF5500]" aria-hidden="true" />
                      <span>Impact</span>
                    </span>
                    <span className="font-semibold text-[var(--text)]">
                      {feature.impactMetric}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
