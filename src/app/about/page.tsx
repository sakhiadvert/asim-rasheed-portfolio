"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, GraduationCap, Layers, MapPin, Sparkles } from "lucide-react";
import {
  CAREER_TIMELINE,
  CLIENTS,
  EDUCATION,
  SKILLS_EXPERTISE,
  TECH_STACK,
} from "@/data/portfolio";

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Editorial Bio Hero */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF5500]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lahore, Pakistan — Serving Global Teams</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            15+ Years Bridging Broadcast Motion, 3D CGI &amp;{" "}
            <span className="text-[#FF5500]">Generative AI</span>.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            I&apos;m Asim Rasheed — a Visual Designer and Animation
            Artist based in Lahore, Pakistan. Starting in live broadcast news
            at DIN News and SBN TV before scaling into product UX at SwipeHalal
            and international agency campaigns at IDM, my work blends broadcast
            discipline, tactile 3D craft, UI/UX systems, and cutting-edge
            Generative AI workflows.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="/Asim_Rasheed_Resume_Updated.pdf"
              download="Asim_Rasheed_Resume_Updated.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#e34b00]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 gap-4 self-center lg:col-span-4">
          {[
            { value: "15+", label: "Years Experience" },
            { value: "14+", label: "Global Clients" },
            { value: "4", label: "Core Disciplines" },
            { value: "27", label: "Software & AI Tools" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[#FF5500]/50"
            >
              <p className="font-display text-3xl font-extrabold text-[#FF5500] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-[var(--text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll-Linked Career Timeline */}
      <section className="mt-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
            Experience // 2007–Present
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Career Timeline
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            From real-time television newsrooms to international fintech,
            public sector, and luxury 3D campaigns.
          </p>
        </div>

        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-[var(--border)] sm:left-4"
          />
          {/* Scroll-linked orange progress spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: "top" }}
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-[#FF5500] sm:left-4"
          />

          <div className="space-y-8">
            {CAREER_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.period}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[#FF5500]/60 sm:p-8"
              >
                {/* Node dot aligned to spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FF5500] bg-[var(--bg)] sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[#FF5500]">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {item.company}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {item.highlight}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section className="mt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
              Tools &amp; Engines
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tech Stack Matrix
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <Layers className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
            <span>Categorized Production Capabilities</span>
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TECH_STACK.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF5500]">
                {group.code}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight">
                {group.category}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills & Expertise + Education */}
      <section className="mt-20 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Skills &amp; Expertise
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {SKILLS_EXPERTISE.map((group) => (
              <div key={group.category}>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {group.category}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-[var(--text)]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF5500]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-4">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[#FF5500]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
              Education
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight">
              {EDUCATION.degree}
            </h2>
            <p className="mt-1.5 text-base font-medium text-[var(--text)]">
              {EDUCATION.institution}
            </p>
          </div>
          <p className="mt-6 border-t border-[var(--border)] pt-4 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Class of {EDUCATION.period}
          </p>
        </div>
      </section>

      {/* Client Roster Pill Strip */}
      <section className="mt-20 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Selected Client Roster</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {CLIENTS.map((client) => (
            <span
              key={client}
              className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--text)]"
            >
              {client}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
