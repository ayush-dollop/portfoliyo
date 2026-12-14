"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type PreloaderPhase = "intro" | "opening" | "done";

const CURTAIN_EASE = [0.77, 0, 0.175, 1] as const;
const TEXT_EASE = [0.22, 1, 0.36, 1] as const;

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<PreloaderPhase>("intro");

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Brief hold after typography reveal, then part both 50/50 curtains
    const openTimer = window.setTimeout(() => {
      setPhase("opening");
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    }, 1050);

    // Fallback cleanup safety timer in case animation callback doesn't fire
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 2050);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase === "done") {
    return null;
  }

  const isOpening = phase === "opening";

  return (
    <div
      aria-hidden="true"
      className={`no-print fixed inset-0 z-[200] overflow-hidden ${isOpening ? "pointer-events-none" : "pointer-events-auto"
        }`}
    >
      {/* Subtle reveal scrim over portfolio underneath */}
      <motion.div
        initial={{ opacity: 0.55 }}
        animate={{ opacity: isOpening ? 0 : 0.55 }}
        transition={{ duration: 0.72, ease: TEXT_EASE }}
        className="absolute inset-0 bg-bg"
      />

      {/* Left 50% Curtain Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "-100%" : "0%" }}
        transition={{ duration: 0.78, ease: CURTAIN_EASE }}
        className="absolute inset-y-0 left-0 w-1/2 bg-bg border-r border-border will-change-transform"
      >
        <div className="absolute inset-0 bg-architectural-grid opacity-45" />
      </motion.div>

      {/* Right 50% Curtain Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isOpening ? "100%" : "0%" }}
        transition={{ duration: 0.78, ease: CURTAIN_EASE }}
        onAnimationComplete={() => {
          if (isOpening) {
            setPhase("done");
          }
        }}
        className="absolute inset-y-0 right-0 w-1/2 bg-bg will-change-transform"
      >
        <div className="absolute inset-0 bg-architectural-grid opacity-45" />
      </motion.div>

      {/* Centered "AYUSH MALI" Cinematic Typography */}
      <motion.div
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={
          isOpening
            ? { opacity: 0, y: -12, scale: 0.97 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.28, ease: TEXT_EASE }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center select-none"
      >
        {/* Subtle Ambient Accent Glow */}
        <div
          className="pointer-events-none absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full opacity-35 blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)",
          }}
        />

        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: TEXT_EASE }}
          className="mb-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.34em] text-accent"
        >
          Portfolio · 2027
        </motion.span>

        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-text">
          <span className="inline-block overflow-hidden py-1">
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: TEXT_EASE }}
              className="inline-block"
            >
              AYUSH
            </motion.span>
          </span>
          <span className="inline-block overflow-hidden py-1">
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.18, ease: TEXT_EASE }}
              className="inline-block font-serif italic font-normal text-text-muted tracking-[0.12em]"
            >
              MALI
            </motion.span>
          </span>
        </div>

        {/* Minimalist Hairline Accent Rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28, ease: TEXT_EASE }}
          className="mt-4 h-px w-24 sm:w-36 origin-center bg-gradient-to-r from-transparent via-accent to-transparent"
        />
      </motion.div>
    </div>
  );
}
