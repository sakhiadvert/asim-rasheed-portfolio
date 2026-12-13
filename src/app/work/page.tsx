"use client";

import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArchiveNoteStrip } from "@/components/ArchiveNoteStrip";
import { EraComparisonSpotlight } from "@/components/EraComparisonSpotlight";
import { FlagshipNewsroomCard } from "@/components/FlagshipNewsroomCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectEra,
  type ProjectItem,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Generative AI & UGC",
  "Motion & 3D",
  "Broadcast & Brand",
];

const ERA_FILTERS: ProjectEra[] = ["All", "AI & Hybrid", "Before AI"];

export default function WorkPage() {
  const [activeEra, setActiveEra] = useState<ProjectEra>("All");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filterBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    return [...PROJECTS]
      .sort((a, b) => a.order - b.order)
      .filter((p) => {
        const eraMatch = activeEra === "All" || p.era === activeEra;
        const catMatch =
          activeCategory === "All" || p.category === activeCategory;
        return eraMatch && catMatch;
      });
  }, [activeEra, activeCategory]);

  const scrollToGridIfNeeded = () => {
    requestAnimationFrame(() => {
      const grid = gridRef.current;
      const bar = filterBarRef.current;
      if (!grid || !bar) return;
      const rect = grid.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.58 || rect.top < 110) {
        bar.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
          FEATURED ARCHIVE • ONGOING &amp; SELECTED
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Curated Highlights &amp; Case Studies
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          A curated cross-section from 15+ years of broadcast, 3D, brand, and
          AI-driven productions—representing active engagements, public reels,
          and flagship client collaborations.
        </p>
      </div>

      {/* Dedicated Pipeline Evolution Spotlight */}
      <EraComparisonSpotlight className="mt-10" />

      {/* Era Switcher + Discipline Filter Tabs Directly Above Project Grid */}
      <div
        ref={filterBarRef}
        className="mt-12 flex scroll-mt-24 flex-col justify-between gap-4 lg:flex-row lg:items-center"
      >
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 sm:inline-flex sm:rounded-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = PROJECTS.filter((p) => {
              const eraMatch = activeEra === "All" || p.era === activeEra;
              const catMatch = category === "All" || p.category === category;
              return eraMatch && catMatch;
            }).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  scrollToGridIfNeeded();
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FF5500] shadow-[0_6px_20px_rgba(255,85,0,0.3)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{category}</span>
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

        <div
          role="tablist"
          aria-label="Filter archive by production era"
          className="inline-flex self-start rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 lg:self-auto"
        >
          {ERA_FILTERS.map((era) => {
            const isActive = activeEra === era;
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
                onClick={() => {
                  setActiveEra(era);
                  scrollToGridIfNeeded();
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-era-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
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
      </div>

      {/* Flagship AI System Card */}
      {activeEra !== "Before AI" &&
        (activeCategory === "All" ||
          activeCategory === "Generative AI & UGC") && (
          <div className="mt-7">
            <FlagshipNewsroomCard />
          </div>
        )}

      {/* Uniform 1:1 Square Grid */}
      {filteredProjects.length === 0 ? (
        <div
          ref={gridRef}
          className="mt-7 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center"
        >
          <p className="font-display text-xl font-bold">
            No projects match this combined filter
          </p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Reset either the Era or Discipline filter to explore all projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveEra("All");
              setActiveCategory("All");
            }}
            className="mt-5 rounded-full bg-[#FF5500] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          ref={gridRef}
          layout
          className="mt-7 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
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
      )}

      <ArchiveNoteStrip className="mt-10" />

      <ProjectLightbox
        project={selectedProject}
        projects={filteredProjects}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
