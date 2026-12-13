"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    try {
      if (sessionStorage.getItem("ar-preloader-done") === "1") {
        frame = requestAnimationFrame(() => setVisible(false));
        return () => cancelAnimationFrame(frame);
      }
    } catch {
      // ignore sessionStorage restrictions
    }

    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out cubic for snappy, refined counter progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          try {
            sessionStorage.setItem("ar-preloader-done", "1");
          } catch {
            // ignore
          }
        }, 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0D0D0D] px-6 py-8 text-[#F5F3EF] sm:px-12 sm:py-12"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-[#A09B93]">
            <span>AR. STUDIO // PORTFOLIO</span>
            <span>LAHORE — 31.5204° N</span>
          </div>

          <div className="my-auto flex flex-col items-start gap-6">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
              >
                ASIM RASHEED<span className="text-[#FF5500]">.</span>
              </motion.h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A09B93]">
              Motion Design · 3D Production · Generative AI
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A09B93]">
                Initializing Stage
              </span>
              <span className="font-mono text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
                {progress}
                <span className="text-[#FF5500]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#FF5500] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
