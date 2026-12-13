"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronsLeftRight, Sparkles } from "lucide-react";

export function EraComparisonSpotlight({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplit((prev) => Math.max(4, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((prev) => Math.min(96, prev + 5));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className={`overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 ${className}`}
    >
      {/* Spotlight Header Row (No Preset Buttons — Slider Handle Only) */}
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5500]/35 bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF5500]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Pipeline Evolution Spotlight</span>
        </span>
        <h3 className="font-display text-base font-bold tracking-tight text-[var(--text)] sm:text-lg">
          Before AI (Manual Craft) → After AI (AI Studio)
        </h3>
      </div>

      {/* Draggable Comparison Viewport — Fits single laptop viewport cleanly */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Drag to compare Before AI manual craft studio and After AI studio workflow"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(split)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-video w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0D0D0D] touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] lg:max-h-[72vh]"
      >
        {/* Base Layer (Right): Crisp Modern Studio Grade After AI + Cool-Slate Ambient Tint */}
        <Image
          src="/media/evolution-after.jpg?v=6"
          alt="After AI studio workflow with generative visual pipeline and multi-agent tools"
          fill
          sizes="(max-width: 1280px) 100vw, 1232px"
          className="pointer-events-none object-cover object-center"
          style={{
            filter: "contrast(1.07) saturate(1.12) brightness(1.03) hue-rotate(-6deg)",
          }}
          draggable={false}
          priority
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(148,163,184,0.08),rgba(15,23,42,0.09)_75%)] mix-blend-color"
        />

        {/* Clipped Top Layer (Left): Stronger Nostalgic Archival Grade Before AI */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <Image
            src="/media/evolution-before.jpg?v=2"
            alt="2007 to 2023 Before AI manual craft studio with Illustrator, Blender, After Effects, and hand-drawn storyboards"
            fill
            sizes="(max-width: 1280px) 100vw, 1232px"
            className="object-cover object-center"
            style={{
              filter: "sepia(0.50) saturate(0.65) contrast(1.10) brightness(0.84)",
            }}
            draggable={false}
            priority
          />
        </div>

        {/* Left Corner Telemetry Badge */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white backdrop-blur-md sm:bottom-3.5 sm:left-3.5 sm:gap-2 sm:px-3 sm:text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-white/75" />
          <span>BEFORE AI // MANUAL CRAFT</span>
        </div>

        {/* Right Corner Telemetry Badge */}
        <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5 rounded-full border border-[#FF5500]/60 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white backdrop-blur-md sm:bottom-3.5 sm:right-3.5 sm:gap-2 sm:px-3 sm:text-[10px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5500]" />
          <span>AFTER AI // AI STUDIO</span>
        </div>

        {/* Vertical Divider Line + Circular Drag Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#FF5500] shadow-[0_0_18px_rgba(255,85,0,0.85)]"
          style={{ left: `${split}%` }}
        >
          <div
            className={`absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FF5500] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform sm:h-11 sm:w-11 ${
              dragging ? "scale-110" : "scale-100"
            }`}
          >
            <ChevronsLeftRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </div>

        {/* Subtle Bottom Center Instruction Pill (Desktop/Tablet) */}
        <div className="pointer-events-none absolute bottom-3.5 left-1/2 z-10 hidden -translate-x-1/2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md md:block">
          Drag Slider to Compare
        </div>
      </div>
    </motion.div>
  );
}
