"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { THREE_D_SHOWCASE } from "@/data/portfolio";

export function ThreeDShowcaseBanner() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const images = THREE_D_SHOWCASE.images;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setActiveIndex(null);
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
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + images.length) % images.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  const currentImage = activeIndex !== null ? images[activeIndex] : null;

  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length
    );
  const goNext = () =>
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % images.length
    );

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="relative mt-10 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:p-10"
      >
        {/* Subtle Warm Studio Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 85, 0, 0.14) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-studio-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_right,black_25%,transparent_80%)]"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Side (~45% on Desktop): Copy, Tools Stack & ArtStation CTA */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5500]/35 bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5500]">
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{THREE_D_SHOWCASE.eyebrow}</span>
            </span>

            <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl lg:text-[2rem]">
              {THREE_D_SHOWCASE.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {THREE_D_SHOWCASE.description}
            </p>

            {/* Tools Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {THREE_D_SHOWCASE.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text)]"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Primary ArtStation CTA */}
            <div className="mt-7">
              <a
                href={THREE_D_SHOWCASE.artStationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(255,85,0,0.28)] transition-all hover:bg-[#e34b00] hover:shadow-[0_14px_32px_rgba(255,85,0,0.38)] active:scale-[0.98]"
              >
                <span>Explore Full 3D Archive on ArtStation</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Side (~55% on Desktop): 6-Image 3x2 Responsive Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {images.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.label} in full-screen viewer`}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0E0E0E] text-left transition-all duration-300 hover:border-[#FF5500] hover:shadow-[0_10px_28px_rgba(255,85,0,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  <Image
                    src={item.src}
                    alt={`${THREE_D_SHOWCASE.title} — ${item.label}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                  />

                  {/* Subtle Bottom Hover Gradient + Expand Indicator */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {item.label}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500] text-white shadow-md">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Full-Screen 3D Render Lightbox Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={titleId}
        className="m-auto max-h-[94vh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-2xl open:block sm:w-[calc(100vw-3rem)]"
      >
        {currentImage && activeIndex !== null && (
          <div className="flex flex-col">
            {/* Lightbox Header */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)]/95 px-5 py-3.5 backdrop-blur-xl sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#FF5500] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                  {currentImage.label}
                </span>
                <h2
                  id={titleId}
                  className="font-display text-sm font-bold tracking-tight text-[var(--text)] sm:text-base"
                >
                  {THREE_D_SHOWCASE.title}
                </h2>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={THREE_D_SHOWCASE.artStationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#e34b00]"
                >
                  <span>View More on ArtStation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  autoFocus
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close 3D render viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* High-Res Contained Render Stage */}
            <div className="relative bg-[#090909] p-4 sm:p-6">
              <div className="relative mx-auto h-[min(66vh,600px)] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={`${THREE_D_SHOWCASE.title} — ${currentImage.label}`}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1024px"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Left / Right Arrow Buttons */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous 3D render"
                className="absolute left-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next 3D render"
                className="absolute right-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] sm:right-8"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Thumbnail Strip */}
              <div className="mt-4 flex items-center justify-center gap-2.5 overflow-x-auto pb-1">
                {images.map((thumb, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${thumb.label}`}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        isActive
                          ? "scale-105 border-[#FF5500] shadow-[0_0_16px_rgba(255,85,0,0.45)]"
                          : "border-white/15 opacity-65 hover:border-white/50 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={thumb.src}
                        alt={thumb.label}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
