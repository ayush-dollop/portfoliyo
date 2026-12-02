"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Code2, Layers, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const PILLARS = [
  {
    icon: Layers,
    title: "Figma to Responsive UI",
    text: "Converting Figma designs into clean, responsive React.js, Next.js, and Tailwind CSS interfaces with consistent visual hierarchy.",
  },
  {
    icon: ShieldCheck,
    title: "MERN APIs, JWT & RBAC",
    text: "Building RESTful Node.js & Express.js backends with MongoDB/MySQL persistence, role-based access control, rate limiting, and session security.",
  },
  {
    icon: Code2,
    title: "Async Queues, AI & Real-Time",
    text: "Orchestrating Redis + BullMQ background jobs, Whisper transcription, TTS, FFmpeg media pipelines, and live Socket.IO progress updates.",
  },
];

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const numericTarget = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState<number>(0);

  useEffect(() => {
    if (!inView || numericTarget === null || prefersReducedMotion) {
      return;
    }

    const start = numericTarget > 100 ? numericTarget - 24 : 0;
    const duration = 900;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (numericTarget - start) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, numericTarget, prefersReducedMotion]);

  if (numericTarget === null) {
    return <span ref={ref}>{value}</span>;
  }

  const shownValue = prefersReducedMotion ? numericTarget : display;

  return (
    <span ref={ref}>
      {shownValue}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-border scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering clarity across"
          accentWord="client & server."
          description="Grounded in JavaScript, modern React ecosystems, and disciplined full-stack execution."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-text leading-relaxed">
                {resumeData.personal.summary}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-bg-elevated p-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-accent mb-2.5">
                  Development Philosophy
                </div>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  {resumeData.personal.philosophy}
                </p>
              </div>
            </Reveal>

            {/* Statistics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {resumeData.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={0.1 + idx * 0.06}>
                  <SpotlightCard className="h-full rounded-2xl border border-border bg-bg-elevated/60 p-5 transition-colors hover:border-border-strong">
                    <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-text">
                      <AnimatedStatValue value={stat.value} />
                    </div>
                    <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent">
                      {stat.label}
                    </div>
                    <p className="mt-1.5 text-xs text-text-muted leading-relaxed">
                      {stat.detail}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Highlights Column */}
          <div className="lg:col-span-5 space-y-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.08 * idx}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SpotlightCard className="group rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6 transition-colors hover:border-border-strong">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent-soft">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-text">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-text-muted leading-relaxed">
                            {pillar.text}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
