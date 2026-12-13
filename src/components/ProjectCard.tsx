"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Film, Lock } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index?: number;
}

export function ProjectCard({
  project,
  onSelect,
  index = 0,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const isAIHybrid = project.era === "AI & Hybrid";
  const videoCount = project.videos.length;
  const stillCount = project.stills.length;
  const mediaBadge = project.isConfidential
    ? "Confidential • NDA"
    : `${videoCount} ${videoCount === 1 ? "Video" : "Videos"}${
        stillCount > 0 ? " • Stills" : ""
      }`;

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.36, delay: Math.min(index * 0.04, 0.24) }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:border-[#FF5500]/75 hover:shadow-[0_14px_38px_rgba(255,85,0,0.14)]"
    >
      {/* Magnetic Floating Cursor Pill on Desktop */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.14 }}
            style={{
              x: smoothX,
              y: smoothY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 hidden items-center gap-1.5 rounded-full bg-[#FF5500] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(255,85,0,0.45)] md:flex"
          >
            <span>{project.isConfidential ? "NDA BRIEF" : "WATCH"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={(e) => {
          const rect = cardRef.current?.getBoundingClientRect();
          if (rect) {
            cursorX.set(e.clientX - rect.left);
            cursorY.set(e.clientY - rect.top);
          }
          setHovered(true);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${project.title} (${mediaBadge})`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] md:cursor-none"
      >
        {/* Uniform 1:1 Square Thumbnail Stage */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#111111]">
          <Image
            src={project.coverImage}
            alt={`${project.title} — ${project.clientCategory}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 ease-out ${
              hovered ? "scale-[1.04]" : "scale-100"
            }`}
          />

          {/* Subtle Vignette */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30 transition-opacity duration-300 ${
              hovered ? "opacity-90" : "opacity-60"
            }`}
          />

          {/* Top Left: Era Pill Tag */}
          <div className="absolute left-3.5 top-3.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
                isAIHybrid
                  ? "border-[#FF5500]/60 bg-black/75 text-white"
                  : "border-white/25 bg-black/65 text-white/95"
              }`}
            >
              {isAIHybrid && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5500]" />
              )}
              <span>{project.era}</span>
            </span>
          </div>

          {/* Top Right: Media Count or Confidential NDA Badge */}
          <div className="absolute right-3.5 top-3.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md transition-colors duration-300 ${
                project.isConfidential
                  ? "border border-amber-400/50 bg-black/75 text-amber-300"
                  : hovered
                    ? "bg-[#FF5500] text-white shadow-[0_0_20px_rgba(255,85,0,0.5)]"
                    : "border border-white/20 bg-black/70 text-white/90"
              }`}
            >
              {project.isConfidential ? (
                <Lock className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Film className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{mediaBadge}</span>
            </span>
          </div>

          {/* Animated Hover Progress Line */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#FF5500] transition-transform duration-500 ease-out ${
              hovered ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </div>

        {/* Card Metadata Footer */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF5500]">
              {project.clientCategory}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[#FF5500]">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--border)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                >
                  {tool}
                </span>
              ))}
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors group-hover:border-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
