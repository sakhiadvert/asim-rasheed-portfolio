"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HeroStage } from "@/components/HeroStage";
import { ClientMarquee } from "@/components/ClientMarquee";
import { EraComparisonSpotlight } from "@/components/EraComparisonSpotlight";
import { FlagshipNewsroomCard } from "@/components/FlagshipNewsroomCard";
import { ArchiveNoteStrip } from "@/components/ArchiveNoteStrip";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { ThreeDShowcaseBanner } from "@/components/ThreeDShowcaseBanner";
import { WorkflowSection } from "@/components/WorkflowSection";
import { PROJECTS, type ProjectEra, type ProjectItem } from "@/data/portfolio";

const ERA_FILTERS: ProjectEra[] = ["All", "AI & Hybrid", "Before AI"];

export default function HomePage() {
  const [selectedEra, setSelectedEra] = useState<ProjectEra>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const selectedWorkHeaderRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(() => {
    const ordered = [...PROJECTS].sort((a, b) => a.order - b.order);
    if (selectedEra === "All") return ordered;
    return ordered.filter((p) => p.era === selectedEra);
  }, [selectedEra]);

  const handleSelectEra = (era: ProjectEra) => {
    setSelectedEra(era);
    requestAnimationFrame(() => {
      const grid = gridRef.current;
      const header = selectedWorkHeaderRef.current;
      if (!grid || !header) return;
      const rect = grid.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.58 || rect.top < 110) {
        header.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <>
      <HeroStage />
      <ClientMarquee />

      {/* Dedicated Pipeline Evolution Spotlight Showcase (Above Selected Work) */}
      <section
        aria-label="Pipeline Evolution Spotlight"
        className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-16 lg:px-8"
      >
        <EraComparisonSpotlight />
      </section>

      {/* Selected Work — Filter Tabs Directly Above 1:1 Square Project Grid */}
      <section
        aria-labelledby="selected-work-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div
          ref={selectedWorkHeaderRef}
          className="flex scroll-mt-24 flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
              FEATURED ARCHIVE • ONGOING &amp; SELECTED
            </p>
            <h2
              id="selected-work-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Curated Highlights
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              A curated cross-section from 15+ years of broadcast, 3D, brand,
              and AI-driven productions—representing active engagements and
              flagship client collaborations.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {/* Animated Era Switcher */}
            <div
              role="tablist"
              aria-label="Filter selected work by production era"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5"
            >
              {ERA_FILTERS.map((era) => {
                const isActive = selectedEra === era;
                const count =
                  era === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.era === era).length;

                return (
                  <button
                    key={era}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectEra(era)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                      isActive
                        ? "text-white"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-era-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#FF5500] shadow-[0_6px_18px_rgba(255,85,0,0.3)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {era === "AI & Hybrid" && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-white" : "bg-[#FF5500]"
                          }`}
                        />
                      )}
                      <span>{era}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? "text-white/85" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500] sm:text-sm"
            >
              <span>Full Showcase</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Flagship AI System Card (Featured in All & AI & Hybrid) */}
        {selectedEra !== "Before AI" && (
          <div className="mt-7">
            <FlagshipNewsroomCard />
          </div>
        )}

        {/* Uniform 1:1 Square Bento Grid */}
        <motion.div
          ref={gridRef}
          layout
          className="mt-7 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard
                  project={project}
                  onSelect={setSelectedProject}
                  index={index}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Full-Width 3D Products & Game Assets Showcase Banner */}
        <ThreeDShowcaseBanner />

        {/* Archive & Full Portfolio Note */}
        <ArchiveNoteStrip className="mt-6" />
      </section>

      <WorkflowSection />

      {/* Bottom Collaboration Callout */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,85,0,0.28) 0%, transparent 70%)",
            }}
          />
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Open to Senior Creative Roles &amp; Select Collaborations.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Available for senior visual direction, motion systems, 3D CGI,
                and Generative AI production globally.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF5500] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,85,0,0.3)] transition-all hover:bg-[#e34b00]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ProjectLightbox
        project={selectedProject}
        projects={visibleProjects}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
