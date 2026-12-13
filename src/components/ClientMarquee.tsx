"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { CLIENTS } from "@/data/portfolio";

export function ClientMarquee() {
  const [hovered, setHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 360,
  });

  // Subtle boost in marquee speed proportional to scroll velocity
  const velocityBoost = useTransform(smoothVelocity, [-1800, 0, 1800], [3.2, 0, 3.2]);

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track) return;

    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const baseSpeed = hovered ? 0.025 : 0.065;
    const boost = Math.abs(velocityBoost.get()) * 0.045;
    let next = baseX.get() - (baseSpeed + boost) * delta;

    if (next <= -halfWidth) {
      next += halfWidth;
    }
    baseX.set(next);
  });

  return (
    <section
      aria-label="Featured clients"
      className="border-y border-[var(--border)] bg-[var(--surface)]/65 py-5"
    >
      <div className="mx-auto mb-2.5 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
          CRAFTING VISUALS FOR GLOBAL BRANDS &amp; INDUSTRY LEADERS
        </p>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-28"
        />

        <motion.div
          ref={trackRef}
          style={{ x: baseX }}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {CLIENTS.map((client) => (
                <div key={`${dup}-${client}`} className="flex items-center">
                  <span className="whitespace-nowrap px-5 font-display text-base font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[#FF5500] sm:px-7 sm:text-xl">
                    {client}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
