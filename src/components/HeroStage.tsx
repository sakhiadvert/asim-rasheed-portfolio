"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, Play, Square } from "lucide-react";
import { HERO_SKILLS } from "@/data/portfolio";

const EQ_BARS = [0.45, 0.85, 0.6, 1.0, 0.72, 0.92, 0.54, 0.8, 0.48];

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const idleVideoRef = useRef<HTMLVideoElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const [isPlayingIntro, setIsPlayingIntro] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [eqLevels, setEqLevels] = useState<number[]>(EQ_BARS);

  // Spring-physics mouse tracking across Hero Stage
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const springX = useSpring(rawMouseX, {
    stiffness: 130,
    damping: 22,
    mass: 0.65,
  });
  const springY = useSpring(rawMouseY, {
    stiffness: 130,
    damping: 22,
    mass: 0.65,
  });

  // Avatar 3D perspective tilt (-6deg to 6deg Y, 4deg to -4deg X)
  const avatarRotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const avatarRotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);

  // Counter-parallax for backdrop text & skill pills
  const backdropX = useTransform(springX, [-0.5, 0.5], [18, -18]);
  const backdropY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  const pillsX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const pillsY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  // Cursor-following radial studio glow behind character
  const glowX = useTransform(springX, [-0.5, 0.5], [-75, 75]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-55, 55]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawMouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handleStageMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  useEffect(() => {
    const idle = idleVideoRef.current;
    if (idle) {
      idle.play().catch(() => {});
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlayingIntro) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const intro = introVideoRef.current;
    if (intro && !analyserRef.current) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const source = ctx.createMediaElementSource(intro);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 32;
          source.connect(analyser);
          analyser.connect(ctx.destination);
          audioCtxRef.current = ctx;
          analyserRef.current = analyser;
        }
      } catch {
        // Fallback to procedural waveform
      }
    }

    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }

    const freqData = new Uint8Array(16);
    const tick = (now: number) => {
      if (analyserRef.current) {
        analyserRef.current.getByteFrequencyData(freqData);
        const sum = freqData.reduce((acc, v) => acc + v, 0);
        if (sum > 0) {
          setEqLevels(
            EQ_BARS.map((_, idx) => {
              const sample = freqData[(idx + 1) % freqData.length] / 255;
              return Math.max(0.22, Math.min(1, sample * 1.25));
            })
          );
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
      }

      setEqLevels(
        EQ_BARS.map(
          (base, idx) =>
            0.28 +
            0.68 *
              Math.abs(Math.sin(now * 0.008 + idx * 0.85) * (0.7 + base * 0.3))
        )
      );
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlayingIntro]);

  const handlePlayIntro = async () => {
    const intro = introVideoRef.current;
    if (!intro) return;

    try {
      intro.currentTime = 0;
      intro.muted = false;
      await intro.play();
      setIsPlayingIntro(true);
    } catch {
      try {
        intro.muted = true;
        await intro.play();
        setIsPlayingIntro(true);
      } catch {
        setIsPlayingIntro(false);
      }
    }
  };

  const handleStopIntro = () => {
    const intro = introVideoRef.current;
    const idle = idleVideoRef.current;
    setIsPlayingIntro(false);
    setEqLevels(EQ_BARS);
    if (intro) {
      intro.pause();
      intro.currentTime = 0;
    }
    if (idle && idle.paused) {
      idle.play().catch(() => {});
    }
  };

  return (
    <section className="relative overflow-hidden pb-16 pt-2 sm:pb-24 sm:pt-3">
      {/* Subtle Architectural Background Grid */}
      <div
        aria-hidden="true"
        className="bg-studio-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      {/* Above-the-Fold Hero Stage (Full Bold Scale + Play Intro Safely Above Bottom Edge) */}
      <div className="relative mx-auto flex min-h-[calc(100dvh-73px)] w-full max-w-7xl flex-col items-center justify-between px-4 pb-5 sm:px-6 lg:px-8">
        {/* Top Hero Eyebrow Badge (Two-Line Hierarchy) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-2 inline-flex flex-col items-center gap-0.5 rounded-2xl border border-[var(--border)] bg-[var(--glass-card)] px-5 py-1.5 text-center shadow-xs backdrop-blur-md"
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text)] sm:text-xs">
            15+ YEARS OF ANIMATION &amp; DESIGN
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FF5500] sm:text-[11px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5500]" />
            NOW POWERED BY AI
          </span>
        </motion.div>

        {/* Interactive Mouse-Tracked Layered Centerpiece Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="relative flex w-full max-w-6xl flex-1 flex-col items-center justify-center"
        >
          {/* LAYER 1 (Back): Clean Syne 800 Outline Wordmark, Cursor-Following Glow, Orbit Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {/* Architectural Syne ExtraBold 800 Backdrop Outline Text (Counter-Parallax) */}
            <motion.div
              style={{ x: backdropX, y: backdropY }}
              className="absolute inset-x-0 top-[22%] flex max-w-full flex-col items-center justify-center overflow-hidden px-2 select-none sm:top-[18%] md:top-[16%] md:overflow-visible md:px-0"
            >
              <span
                className="text-center text-[clamp(2.05rem,10vw,3.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em] md:text-[clamp(3.3rem,11.8vw,9.4rem)] md:leading-[0.86] md:tracking-[-0.03em]"
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontWeight: 800,
                  color: "var(--bg)",
                  paintOrder: "stroke fill",
                  WebkitTextStroke: "3px var(--hero-wordmark-stroke)",
                }}
              >
                ASIM
              </span>
              <span
                className="text-center text-[clamp(2.05rem,10vw,3.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.05em] md:text-[clamp(3.3rem,11.8vw,9.4rem)] md:leading-[0.86] md:tracking-[-0.03em]"
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontWeight: 800,
                  color: "var(--bg)",
                  paintOrder: "stroke fill",
                  WebkitTextStroke: "3px var(--hero-wordmark-stroke)",
                }}
              >
                RASHEED
              </span>
            </motion.div>

            {/* Cursor-Following Burnt-Orange Studio Radial Glow (Layered over text fill, behind avatar) */}
            <motion.div
              style={{ x: glowX, y: glowY }}
              className="relative h-[330px] w-[330px] rounded-full sm:h-[450px] sm:w-[450px] lg:h-[520px] lg:w-[520px]"
            >
              <div
                className="h-full w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 85, 0, 0.34) 0%, rgba(255, 85, 0, 0.11) 46%, transparent 72%)",
                }}
              />
            </motion.div>

            {/* Concentric Orbit Rings Behind Character */}
            <div className="animate-orbit-slow absolute h-[320px] w-[320px] rounded-full border border-[#FF5500]/25 sm:h-[430px] sm:w-[430px] lg:h-[500px] lg:w-[500px]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF5500]" />
            </div>
            <div className="animate-orbit-reverse absolute h-[250px] w-[250px] rounded-full border border-dashed border-[var(--border-strong)] sm:h-[340px] sm:w-[340px] lg:h-[395px] lg:w-[395px]" />
          </div>

          {/* LAYER 2 (Middle): Full-Body Transparent WebM Character with 3D Tilt */}
          <div className="relative z-10 flex flex-col items-center justify-end">
            <motion.div
              onMouseEnter={() => setAvatarHovered(true)}
              onMouseLeave={() => setAvatarHovered(false)}
              style={{
                perspective: 1100,
                rotateY: avatarRotateY,
                rotateX: avatarRotateX,
                transformStyle: "preserve-3d",
              }}
              className="relative flex h-[380px] w-[270px] items-end justify-center sm:h-[460px] sm:w-[330px] lg:h-[520px] lg:w-[380px]"
            >
              {/* Hover Speech Bubble when Idle */}
              <AnimatePresence>
                {avatarHovered && !isPlayingIntro && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.94 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none absolute -top-2 right-0 z-30 rounded-2xl rounded-bl-sm border border-[#FF5500]/45 bg-[var(--glass-card)] px-3.5 py-2 font-mono text-[11px] font-medium text-[var(--text)] shadow-lg backdrop-blur-xl sm:-right-8 sm:top-4"
                  >
                    Salam! Click Play Intro 👋
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Soft Elliptical Contact Shadow Beneath Sneakers */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 left-1/2 h-7 w-56 -translate-x-1/2 rounded-full blur-md sm:w-64"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.48) 0%, rgba(0, 0, 0, 0.18) 48%, transparent 75%)",
                }}
              />

              {/* Stacked Zero-Flash Video Elements (Mounted Always, Toggle Opacity & Z-Index) */}
              <video
                ref={idleVideoRef}
                src="/media/avatar-idle.webm"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Asim Rasheed 3D full-body avatar idle animation"
                className={`absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_20px_24px_rgba(0,0,0,0.28)] transition-opacity duration-150 ${
                  isPlayingIntro
                    ? "pointer-events-none z-10 opacity-0"
                    : "z-20 opacity-100"
                }`}
              />

              <video
                ref={introVideoRef}
                src="/media/avatar-intro.webm"
                playsInline
                preload="auto"
                onCanPlay={() => setIntroReady(true)}
                onEnded={handleStopIntro}
                aria-label="Asim Rasheed 3D full-body avatar speaking intro"
                className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_20px_24px_rgba(0,0,0,0.28)] transition-opacity duration-150 ${
                  isPlayingIntro ? "z-20 opacity-100" : "z-10 opacity-0"
                }`}
              />
            </motion.div>

            {/* Centered PLAY INTRO / LIVE + STOP Pill Right Below Avatar Sneakers */}
            <div className="relative z-30 mt-2.5 flex items-center justify-center">
              {!isPlayingIntro ? (
                <motion.button
                  type="button"
                  onClick={handlePlayIntro}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Play Asim Rasheed avatar intro video with audio"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#FF5500]/45 bg-[var(--glass-card)] py-2 pl-2.5 pr-4 text-xs font-semibold text-[var(--text)] shadow-[0_12px_32px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-colors hover:border-[#FF5500]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500] text-white shadow-sm transition-transform group-hover:scale-105">
                    <Play
                      className="ml-0.5 h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em]">
                    Play Intro
                  </span>
                  {!introReady && (
                    <span className="sr-only">Loading intro video</span>
                  )}
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-3 rounded-full border border-[#FF5500]/60 bg-[var(--glass-card)] py-2 pl-3.5 pr-2.5 shadow-[0_12px_32px_rgba(255,85,0,0.22)] backdrop-blur-xl"
                >
                  <div
                    aria-hidden="true"
                    className="flex h-5 items-center gap-[3px]"
                  >
                    {eqLevels.map((lvl, i) => (
                      <span
                        key={i}
                        className="w-[3px] rounded-full bg-[#FF5500] transition-[height] duration-75"
                        style={{ height: `${Math.round(lvl * 18)}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF5500]">
                    Live
                  </span>
                  <button
                    type="button"
                    onClick={handleStopIntro}
                    aria-label="Stop intro playback"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#e34b00]"
                  >
                    <Square
                      className="h-2.5 w-2.5 fill-current"
                      aria-hidden="true"
                    />
                    <span>Stop</span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>

          {/* LAYER 3 (Front/Orbiting): 8 Symmetric Glassmorphic Skill Pills (Counter-Parallax) */}
          <motion.div
            style={{ x: pillsX, y: pillsY }}
            aria-label="Core creative capabilities"
            className="pointer-events-none absolute inset-0 z-20 hidden sm:block"
          >
            {HERO_SKILLS.map((skill) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, skill.offsetY, 0],
                }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.12 + skill.delay * 0.15 },
                  scale: { duration: 0.5, delay: 0.12 + skill.delay * 0.15 },
                  y: {
                    duration: skill.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: skill.delay,
                  },
                }}
                className={`absolute ${skill.positionClass}`}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-card)] px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                  <span className="whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--text)]">
                    {skill.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Skill Pills Strip (Below 640px) */}
        <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
          {HERO_SKILLS.map((skill) => (
            <span
              key={skill.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--glass-card)] px-3 py-1 font-mono text-[10px] text-[var(--text)] backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
              {skill.label}
            </span>
          ))}
        </div>
      </div>

      {/* Sub-Headline & CTAs Below Initial Viewport Fold */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative mx-auto mt-6 flex max-w-2xl flex-col items-center px-4 text-center sm:mt-8"
      >
        <h1 className="font-display text-2xl font-bold leading-[1.2] tracking-tight text-[var(--text)] sm:text-4xl">
          Designing visual stories where{" "}
          <span className="text-[#FF5500]">
            3D, motion &amp; Generative AI
          </span>{" "}
          collide.
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Asim Rasheed — Visual Designer
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,85,0,0.3)] transition-all hover:bg-[#e34b00] hover:shadow-[0_14px_34px_rgba(255,85,0,0.4)] active:scale-[0.98]"
          >
            <span>Explore Curated Work</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href="/Asim_Rasheed_Resume_Updated.pdf"
            download="Asim_Rasheed_Resume_Updated.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-7 py-3.5 text-sm font-semibold text-[var(--text)] transition-all hover:border-[#FF5500] hover:text-[#FF5500] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
