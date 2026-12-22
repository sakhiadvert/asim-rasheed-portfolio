"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  type ProjectItem,
} from "@/data/portfolio";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  projects?: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
  onClose: () => void;
}

type MediaEntry =
  | {
      kind: "video";
      id: string;
      label: string;
      url: string;
      thumbnailUrl: string;
      aspect: "9:16" | "16:9";
    }
  | {
      kind: "still";
      id: string;
      label: string;
      src: string;
    };

export function ProjectLightbox({
  project,
  projects = [],
  onSelectProject,
  onClose,
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const currentProjectIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const hasMultipleProjects =
    projects.length > 1 && currentProjectIndex !== -1 && !!onSelectProject;

  const handlePrevProject = () => {
    if (!hasMultipleProjects || !onSelectProject) return;
    const prevIdx =
      (currentProjectIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIdx]);
  };

  const handleNextProject = () => {
    if (!hasMultipleProjects || !onSelectProject) return;
    const nextIdx = (currentProjectIndex + 1) % projects.length;
    onSelectProject(projects[nextIdx]);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="m-auto max-h-[94vh] w-[calc(100vw-1.5rem)] max-w-7xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-2xl open:block sm:w-[calc(100vw-3rem)]"
    >
      {project && (
        <LightboxContent
          key={project.id}
          project={project}
          titleId={titleId}
          currentProjectIndex={currentProjectIndex}
          totalProjects={projects.length}
          hasMultipleProjects={hasMultipleProjects}
          onPrevProject={handlePrevProject}
          onNextProject={handleNextProject}
          onRequestClose={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  );
}

function LightboxContent({
  project,
  titleId,
  currentProjectIndex,
  totalProjects,
  hasMultipleProjects,
  onPrevProject,
  onNextProject,
  onRequestClose,
}: {
  project: ProjectItem;
  titleId: string;
  currentProjectIndex: number;
  totalProjects: number;
  hasMultipleProjects: boolean;
  onPrevProject: () => void;
  onNextProject: () => void;
  onRequestClose: () => void;
}) {
  const mediaList = useMemo<MediaEntry[]>(() => {
    if (project.isConfidential) return [];

    const videos: MediaEntry[] = project.videos.map((v, i) => ({
      kind: "video",
      id: v.id || `video-${i}`,
      label: v.title || `Video ${String(i + 1).padStart(2, "0")}`,
      url: v.url,
      thumbnailUrl: getYouTubeThumbnailUrl(v.url),
      aspect: v.aspect,
    }));

    const stills: MediaEntry[] = project.stills.map((src, i) => ({
      kind: "still",
      id: `still-${i}`,
      label: `Still ${String(i + 1).padStart(2, "0")}`,
      src,
    }));

    return [...videos, ...stills];
  }, [project]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaFilter, setMediaFilter] = useState<"all" | "videos" | "stills">(
    "all"
  );
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const stripItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const videoCount = project.videos.length;
  const stillCount = project.stills.length;
  const hasBothTypes = videoCount > 0 && stillCount > 0;

  const filteredStripItems = useMemo(() => {
    return mediaList
      .map((item, globalIndex) => ({ item, globalIndex }))
      .filter(({ item }) => {
        if (mediaFilter === "videos") return item.kind === "video";
        if (mediaFilter === "stills") return item.kind === "still";
        return true;
      });
  }, [mediaList, mediaFilter]);

  const activeMedia = mediaList[activeIndex] ?? mediaList[0];
  const activeEmbedUrl =
    activeMedia?.kind === "video"
      ? getYouTubeEmbedUrl(activeMedia.url, shouldAutoplay)
      : "";
  const isAIHybrid = project.era === "AI & Hybrid";

  // Keyboard Left / Right navigation:
  // Navigate across media items if >1 exist; otherwise step between projects
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (mediaList.length > 1) {
          setShouldAutoplay(true);
          setActiveIndex(
            (prev) => (prev - 1 + mediaList.length) % mediaList.length
          );
        } else if (hasMultipleProjects) {
          onPrevProject();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (mediaList.length > 1) {
          setShouldAutoplay(true);
          setActiveIndex((prev) => (prev + 1) % mediaList.length);
        } else if (hasMultipleProjects) {
          onNextProject();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mediaList.length, hasMultipleProjects, onPrevProject, onNextProject]);

  useEffect(() => {
    if (mediaList.length <= 1) return;
    stripItemRefs.current[activeIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex, mediaList.length]);

  const goPrevMedia = () => {
    setShouldAutoplay(true);
    setActiveIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };
  const goNextMedia = () => {
    setShouldAutoplay(true);
    setActiveIndex((prev) => (prev + 1) % mediaList.length);
  };

  return (
    <div className="flex flex-col">
      {/* Sticky Theater Header */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/95 px-5 py-3.5 backdrop-blur-xl sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isAIHybrid
                ? "border-[#FF5500]/45 bg-[var(--accent-soft)] text-[#FF5500]"
                : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)]"
            }`}
          >
            {isAIHybrid && (
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5500]" />
            )}
            <span>{project.era}</span>
          </span>

          {project.isConfidential && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-300">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Confidential • Pre-Launch</span>
            </span>
          )}

          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.clientCategory}
          </span>
        </div>

        {/* Project-to-Project Navigation + Close */}
        <div className="flex items-center gap-2">
          {hasMultipleProjects && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrevProject}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Prev Project</span>
              </button>

              <span className="hidden px-1 font-mono text-[11px] tabular-nums text-[var(--text-muted)] sm:inline">
                {String(currentProjectIndex + 1).padStart(2, "0")}/
                {String(totalProjects).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={onNextProject}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
              >
                <span className="hidden sm:inline">Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <button
            type="button"
            autoFocus
            onClick={onRequestClose}
            aria-label="Close case study theater"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Stage: Confidential NDA Panel OR Multi-Media YouTube + Still Viewer */}
      {project.isConfidential ? (
        <div className="relative overflow-hidden bg-[#0A0A0A] px-6 py-12 text-white sm:px-12 sm:py-16">
          {/* Subtle Blurred Cover Backdrop + Grid */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src={project.coverImage}
              alt=""
              fill
              sizes="(max-width: 1200px) 100vw, 1080px"
              className="scale-110 object-cover opacity-20 blur-2xl"
            />
            <div className="bg-studio-grid absolute inset-0 opacity-20" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,85,0,0.16) 0%, rgba(10,10,10,0.88) 65%)",
              }}
            />
          </div>

          {/* Centered NDA Showcase Card */}
          <div className="relative mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-white/15 bg-black/55 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-10">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF5500]/45 bg-[#FF5500]/15 text-[#FF5500] shadow-[0_0_32px_rgba(255,85,0,0.28)]">
              <ShieldCheck className="h-8 w-8" aria-hidden="true" />
            </span>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Protected Client Deliverable // Active NDA</span>
            </span>

            <h2
              id={titleId}
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {project.title}
            </h2>

            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FF5500]">
              {project.clientCategory} · {project.era}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-white/85 sm:text-base">
              {project.confidentialityMessage}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#0A0A0A] px-4 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
          {/* Stage Status & Media Arrow Controls */}
          <div className="mb-3 flex items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
              <span className="rounded-full bg-[#FF5500] px-2.5 py-0.5 text-[10px] font-bold text-white">
                {activeMedia?.label}
              </span>
              <span>
                {activeMedia?.kind === "video"
                  ? `${activeMedia.aspect} YouTube Reel`
                  : "High-Res Still Frame"}
              </span>
            </div>

            {mediaList.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevMedia}
                  aria-label="Previous media item"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs tabular-nums text-white/75">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(mediaList.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={goNextMedia}
                  aria-label="Next media item"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Responsive 2-Column Theater Stage (Desktop Side-by-Side / Mobile Stacked) */}
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            {/* Left Column (~72% on Desktop): Large Main Media Stage */}
            <div
              className={`min-w-0 ${
                mediaList.length > 1 ? "lg:w-[72%] lg:pr-5" : "w-full"
              }`}
            >
              <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-black p-2 sm:p-3 lg:h-[min(75vh,640px)]">
                {activeMedia?.kind === "video" ? (
                  activeMedia.aspect === "9:16" ? (
                    <div className="relative mx-auto aspect-[9/16] h-[min(70vh,600px)] max-h-[75vh] max-w-full overflow-hidden rounded-xl bg-black shadow-2xl lg:h-full">
                      <iframe
                        key={activeEmbedUrl}
                        src={activeEmbedUrl}
                        title={`${project.title} — ${activeMedia.label}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="relative mx-auto aspect-video w-full max-h-[75vh] overflow-hidden rounded-xl bg-black shadow-2xl">
                      <iframe
                        key={activeEmbedUrl}
                        src={activeEmbedUrl}
                        title={`${project.title} — ${activeMedia.label}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  )
                ) : activeMedia?.kind === "still" ? (
                  <div className="relative mx-auto h-[min(58vh,520px)] max-h-[75vh] w-full overflow-hidden rounded-xl bg-[#090909] lg:h-full">
                    <Image
                      key={activeMedia.src}
                      src={activeMedia.src}
                      alt={`${project.title} — ${activeMedia.label}`}
                      fill
                      sizes="(max-width: 1200px) 100vw, 920px"
                      className="object-contain"
                      priority
                    />
                  </div>
                ) : null}
              </div>
            </div>

            {/* Right Column (~28% Desktop Sidebar) / Bottom Horizontal Strip (Mobile) */}
            {mediaList.length > 1 && (
              <aside
                aria-label="Media playlist"
                className="mt-4 flex min-w-0 flex-col lg:mt-0 lg:max-h-[min(75vh,640px)] lg:w-[28%] lg:border-l lg:border-white/10 lg:pl-5"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    Playlist ({mediaList.length})
                  </span>
                  {hasBothTypes && (
                    <span className="font-mono text-[10px] text-white/45">
                      Videos + Stills
                    </span>
                  )}
                </div>

                {/* Conditional Mini Filter Tabs (Only when project has BOTH videos and stills) */}
                {hasBothTypes && (
                  <div
                    role="tablist"
                    aria-label="Filter project media by type"
                    className="mb-3 inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:w-full"
                  >
                    {(
                      [
                        { id: "all", label: `All (${mediaList.length})` },
                        { id: "videos", label: `Videos (${videoCount})` },
                        { id: "stills", label: `Stills (${stillCount})` },
                      ] as const
                    ).map((tab) => {
                      const isTabActive = mediaFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isTabActive}
                          onClick={() => {
                            setMediaFilter(tab.id);
                            if (
                              tab.id === "videos" &&
                              activeMedia?.kind !== "video"
                            ) {
                              setActiveIndex(0);
                            } else if (
                              tab.id === "stills" &&
                              activeMedia?.kind !== "still"
                            ) {
                              setActiveIndex(videoCount);
                            }
                          }}
                          className={`flex-1 rounded-full px-2.5 py-1 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                            isTabActive
                              ? "bg-orange-500 text-white shadow-[0_4px_14px_rgba(255,85,0,0.35)]"
                              : "text-white/70 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Scrollable Playlist: Horizontal on < lg, Vertical on lg+ */}
                <div
                  role="tablist"
                  aria-label="Project videos and still frames"
                  className="flex items-stretch gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-2.5 lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0 lg:pr-1"
                >
                  {filteredStripItems.map(({ item, globalIndex }) => {
                    const isActive = globalIndex === activeIndex;
                    const showDividerBeforeStill =
                      mediaFilter === "all" &&
                      hasBothTypes &&
                      globalIndex === videoCount;

                    if (item.kind === "video") {
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            stripItemRefs.current[globalIndex] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveIndex(globalIndex);
                            setShouldAutoplay(true);
                          }}
                          className={`group flex w-36 shrink-0 flex-col overflow-hidden rounded-xl border text-left transition-all sm:w-40 lg:w-full lg:flex-row lg:items-center lg:gap-3 lg:p-1.5 ${
                            isActive
                              ? "border-orange-500 bg-orange-500/15 shadow-[0_0_20px_rgba(255,85,0,0.45)]"
                              : "border-white/15 bg-white/[0.05] hover:border-orange-500/60"
                          }`}
                        >
                          <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black lg:w-28 lg:rounded-lg">
                            {item.thumbnailUrl && (
                              <Image
                                src={item.thumbnailUrl}
                                alt={item.label}
                                fill
                                sizes="160px"
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                            <span className="absolute right-1.5 top-1.5 rounded border border-orange-400/50 bg-orange-500/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white shadow-sm">
                              {item.aspect}
                            </span>
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span
                                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition-transform group-hover:scale-110 ${
                                  isActive
                                    ? "border-orange-500 bg-orange-500 text-white"
                                    : "border-white/30 bg-black/65 text-white"
                                }`}
                              >
                                <Play
                                  className="ml-0.5 h-3 w-3 fill-current"
                                  aria-hidden="true"
                                />
                              </span>
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 px-2.5 py-1.5 lg:px-0 lg:py-0">
                            <p
                              className={`truncate font-mono text-[10px] font-semibold lg:text-[11px] ${
                                isActive ? "text-white" : "text-white/85"
                              }`}
                            >
                              {item.label}
                            </p>
                            <p className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.12em] text-orange-400 lg:block">
                              {item.aspect} Video
                            </p>
                          </div>
                        </button>
                      );
                    }

                    return (
                      <div
                        key={item.id}
                        className="flex shrink-0 items-stretch gap-3 lg:w-full lg:flex-col lg:gap-2.5"
                      >
                        {showDividerBeforeStill && (
                          <div
                            aria-hidden="true"
                            className="my-2 w-px shrink-0 self-stretch bg-white/15 lg:my-0.5 lg:h-px lg:w-full"
                          />
                        )}
                        <button
                          ref={(el) => {
                            stripItemRefs.current[globalIndex] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveIndex(globalIndex)}
                          className={`group flex w-36 shrink-0 flex-col overflow-hidden rounded-xl border text-left transition-all sm:w-40 lg:w-full lg:flex-row lg:items-center lg:gap-3 lg:p-1.5 ${
                            isActive
                              ? "border-orange-500 bg-orange-500/15 shadow-[0_0_20px_rgba(255,85,0,0.45)]"
                              : "border-white/15 bg-white/[0.05] hover:border-orange-500/60"
                          }`}
                        >
                          <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black lg:w-28 lg:rounded-lg">
                            <Image
                              src={item.src}
                              alt={item.label}
                              fill
                              sizes="160px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded border border-white/15 bg-black/75 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white/75">
                              <ImageIcon
                                className="h-2.5 w-2.5 text-white/65"
                                aria-hidden="true"
                              />
                              <span>IMG</span>
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 px-2.5 py-1.5 lg:px-0 lg:py-0">
                            <p
                              className={`truncate font-mono text-[10px] font-semibold lg:text-[11px] ${
                                isActive ? "text-white" : "text-white/85"
                              }`}
                            >
                              {item.label}
                            </p>
                            <p className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.12em] text-white/50 lg:block">
                              Still Frame
                            </p>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </aside>
            )}
          </div>
        </div>
      )}

      {/* Case Study Details Footer (Crisp Light/Dark Surface) */}
      <div className="grid gap-8 bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span>{project.client}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          {!project.isConfidential ? (
            <h1
              id={titleId}
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {project.title}
            </h1>
          ) : (
            <p className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              {project.title}
            </p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--text)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 lg:col-span-5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5500]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Deliverables &amp; Scope</span>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
            {project.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[var(--border)] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Tip:{" "}
            {project.isConfidential
              ? "Use ← / → keys to switch projects · Esc to close"
              : "Use ← / → keys to switch media · Esc to close"}
          </p>
        </div>
      </div>
    </div>
  );
}
