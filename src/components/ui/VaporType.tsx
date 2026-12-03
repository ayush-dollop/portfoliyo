"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useMemo, useRef } from "react";

interface VaporTypeProps {
  text: string;
  className?: string;
  /** Delay before the first word starts printing (seconds). */
  delay?: number;
  /** Delay step between consecutive words (seconds). */
  wordStagger?: number;
  /** Kept for API compatibility; word-level reveal minimizes DOM/compositor overhead. */
  charStagger?: number;
  /** Wait until element enters viewport before printing words. */
  triggerOnView?: boolean;
  /** Keep initial paint opaque so above-the-fold Hero LCP is never delayed. */
  instantLcp?: boolean;
}

export function VaporType({
  text,
  className = "",
  delay = 0.06,
  wordStagger = 0.1,
  triggerOnView = false,
  instantLcp = false,
}: VaporTypeProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();

  const shouldReveal = triggerOnView ? inView : true;

  const words = useMemo(() => text.split(" "), [text]);

  if (prefersReducedMotion || instantLcp) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={`relative inline ${className}`}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {words.map((word, wordIdx) => (
          <Fragment key={`${word}-${wordIdx}`}>
            <motion.span
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={
                shouldReveal
                  ? {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.36,
                        delay: delay + wordIdx * wordStagger,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
                  : { opacity: 0, y: 6, filter: "blur(4px)" }
              }
              className="inline-block whitespace-nowrap"
            >
              {word}
            </motion.span>
            {wordIdx < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
