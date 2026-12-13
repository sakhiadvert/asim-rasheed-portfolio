import Link from "next/link";
import { ArrowUpRight, Archive } from "lucide-react";

export function ArchiveNoteStrip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:px-6 ${className}`}
    >
      <div className="flex items-start gap-3 sm:items-center">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF5500] sm:mt-0">
          <Archive className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          Showing a curated selection of public and pre-launch projects.
          Extensive broadcast archives, commercial reels, and full
          NDA-protected case studies are available upon request.
        </p>
      </div>

      <Link
        href="/contact"
        className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#FF5500]/40 bg-[var(--bg)] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FF5500] transition-colors hover:bg-[#FF5500] hover:text-white sm:self-center"
      >
        <span>Request Full Archive</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
