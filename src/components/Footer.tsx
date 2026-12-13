import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] font-display text-base font-extrabold text-[var(--text)]">
                AR<span className="text-[#FF5500]">.</span>
              </span>
              <span className="font-display text-lg font-bold tracking-[0.12em]">
                ASIM RASHEED
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              Senior Visual Designer crafting broadcast motion systems, 3D CGI
              worlds, UI/UX products, and Generative AI performance stories.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5500]" />
              <span>Available for Global Commissions</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  Curated Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  About &amp; Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  Let&apos;s Connect
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="group inline-flex items-center gap-2.5 text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  <Mail className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  <Phone className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[var(--text-muted)]">
                <MapPin className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>{CONTACT_INFO.location}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text)] transition-colors hover:text-[#FF5500]"
                >
                  <span>{CONTACT_INFO.linkedinDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p className="font-mono">
            © {new Date().getFullYear()} ASIM RASHEED. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono">
            MOTION DESIGN · 3D PRODUCTION · GENERATIVE AI
          </p>
        </div>
      </div>
    </footer>
  );
}
