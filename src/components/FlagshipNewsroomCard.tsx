"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, UserCheck } from "lucide-react";
import { FLAGSHIP_METRICS, OPERATOR_CALLOUT } from "@/data/aiNewsroom";

export function FlagshipNewsroomCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-3xl border border-[#FF5500]/40 bg-[var(--surface)] p-6 shadow-[0_12px_40px_rgba(255,85,0,0.08)] transition-all duration-300 hover:border-[#FF5500] hover:shadow-[0_18px_52px_rgba(255,85,0,0.16)] sm:p-8 lg:p-10"
    >
      {/* Ambient Accent Glow & Studio Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(circle, rgba(255,85,0,0.2) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-studio-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]"
      />

      {/* Clean Single-Column Layout */}
      <div className="relative max-w-4xl">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/50 bg-[#FF5500]/12 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF5500]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5500]" />
            <span>FLAGSHIP AI SYSTEM</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
            <Sparkles className="h-3 w-3 text-[#FF5500]" aria-hidden="true" />
            <span>AI &amp; Hybrid Architecture</span>
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl">
          AI-Powered Digital Newsroom
        </h3>
        <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FF5500] sm:text-sm">
          End-to-End AI News Intelligence, Editorial &amp; Multimedia Automation System
        </p>

        {/* Signature Highlight Callout */}
        <div className="mt-5 rounded-2xl border border-[#FF5500]/35 border-l-4 border-l-[#FF5500] bg-gradient-to-r from-[#FF5500]/12 via-[#FF5500]/5 to-transparent p-4 sm:p-5">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FF5500] text-white shadow-[0_6px_16px_rgba(255,85,0,0.3)]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold leading-snug text-[var(--text)] sm:text-xl">
                A full-scale digital newsroom engineered to be operated by a
                single person, even part-time.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                With AI automating news graphics, video editing, 2D/3D
                animations, and documentaries.
              </p>
            </div>
          </div>
        </div>

        {/* Metric Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {FLAGSHIP_METRICS.map((metric) => {
            const isOperatorBadge = metric === OPERATOR_CALLOUT.badge;
            const isVisualAIBadge = metric === "2D/3D & Documentary AI";
            return (
              <span
                key={metric}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs ${
                  isOperatorBadge
                    ? "border-[#FF5500]/65 bg-[#FF5500]/15 font-bold text-[#FF5500] shadow-[0_4px_14px_rgba(255,85,0,0.16)]"
                    : isVisualAIBadge
                      ? "border-[#FF5500]/40 bg-[var(--bg)] font-semibold text-[var(--text)]"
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

        {/* Interactive Case Study CTA */}
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            href="/projects/ai-digital-newsroom"
            className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,85,0,0.32)] transition-all hover:bg-[#e34b00] hover:shadow-[0_14px_34px_rgba(255,85,0,0.44)] active:scale-[0.98]"
          >
            <span>Explore Interactive Case Study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Includes Live 13-Stage Pipeline Demo
          </span>
        </div>
      </div>
    </motion.article>
  );
}
