"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/portfolio";

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<string>(WORKFLOW_STEPS[0].step);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5500]">
            Production Pipeline
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            From Concept to Final Cut
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          Hover or tap any stage to inspect the tools behind each phase.
        </p>
      </div>

      {/* Compact Interactive 4-Step Strip */}
      <div className="mt-7 grid gap-3 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((item, idx) => {
          const isOpen = activeStep === item.step;

          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onMouseEnter={() => setActiveStep(item.step)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
                isOpen
                  ? "border-[#FF5500] bg-[var(--surface)] shadow-[0_10px_28px_rgba(255,85,0,0.1)]"
                  : "border-[var(--border)] bg-[var(--surface)]/75 hover:border-[#FF5500]/50"
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveStep(item.step)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <div>
                  <span className="font-mono text-lg font-bold text-[#FF5500]">
                    {item.step}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold tracking-tight text-[var(--text)] sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <ChevronRight
                  className={`mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-90 text-[#FF5500]" : "group-hover:translate-x-0.5"
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[#FF5500]/30 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FF5500]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
