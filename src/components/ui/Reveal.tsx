"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { VaporType } from "@/components/ui/VaporType";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
}) {
  const titleWordsCount = title.trim().split(/\s+/).length;
  const wordStagger = 0.14;

  return (
    <div className="mb-12 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs tracking-widest text-accent">
            {index}
          </span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-text leading-[1.08]">
          <VaporType
            text={title}
            delay={0.05}
            wordStagger={wordStagger}
            charStagger={0.018}
            triggerOnView
          />
          {accentWord ? (
            <>
              {" "}
              <VaporType
                text={accentWord}
                delay={0.05 + titleWordsCount * wordStagger}
                wordStagger={wordStagger}
                charStagger={0.018}
                triggerOnView
                className="font-serif italic font-normal text-accent"
              />
            </>
          ) : null}
        </h2>
        {description ? (
          <Reveal delay={0.12}>
            <p className="max-w-md text-sm sm:text-base text-text-muted leading-relaxed">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
