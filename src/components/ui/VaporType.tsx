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
  /** Delay step between characters inside a word (seconds). */
  charStagger?: number;
  /** Wait until element enters viewport before printing words. */
  triggerOnView?: boolean;
}

export function VaporType({
  text,
  className = "",
  delay = 0.08,
  wordStagger = 0.2,
  charStagger = 0.022,
  triggerOnView = false,
}: VaporTypeProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();

  const shouldReveal = triggerOnView ? inView : true;

  const wordEntries = useMemo(() => {
    return text.split(" ").map((word, wordIdx) => ({
      word,
      wordIdx,
      chars: Array.from(word),
    }));
  }, [text]);

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={`relative inline ${className}`}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {wordEntries.map(({ word, wordIdx, chars }) => (
          <Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {chars.map((char, charIdx) => {
                const printDelay =
                  delay + wordIdx * wordStagger + charIdx * charStagger;

                return (
                  <motion.span
                    key={`${char}-${charIdx}`}
                    initial={{ opacity: 0, x: -5, y: 5, filter: "blur(6px)" }}
                    animate={
                      shouldReveal
                        ? {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            filter: "blur(0px)",
                            transition: {
                              duration: 0.42,
                              delay: printDelay,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }
                        : { opacity: 0, x: -5, y: 5, filter: "blur(6px)" }
                    }
                    className="inline-block will-change-[transform,opacity,filter]"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
            {wordIdx < wordEntries.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
