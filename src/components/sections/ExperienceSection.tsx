"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Calendar, CheckCircle2, MapPin } from "lucide-react";
import { useRef } from "react";
import { resumeData } from "@/data/resume";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-border scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience & Training"
          title="Hands-on engineering"
          accentWord="timeline."
          description="Practical full-stack development across MERN architecture, APIs, authentication, and Agile workflows."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border"
          />
          {/* Scroll-driven animated progress line */}
          {!prefersReducedMotion ? (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScale }}
              className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px origin-top bg-accent"
            />
          ) : null}

          <div className="space-y-10 sm:space-y-12">
            {resumeData.experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="relative group">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 sm:-left-10 top-6 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-border-strong bg-bg transition-colors group-hover:border-accent"
                  >
                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent" />
                  </span>

                  <SpotlightCard className="rounded-2xl border border-border bg-bg-elevated p-6 sm:p-8 transition-colors hover:border-border-strong">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border pb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="font-mono text-xs text-accent">
                            {exp.index}
                          </span>
                          <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                            {exp.status}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-text">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-medium text-accent">
                          {exp.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap md:flex-col md:items-end gap-2 font-mono text-xs text-text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-accent" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-text-subtle" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm sm:text-base text-text-muted leading-relaxed">
                      {exp.summary}
                    </p>

                    <div className="mt-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-widest text-text-subtle mb-3">
                        Key Responsibilities & Contributions
                      </h4>
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-text leading-relaxed"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] text-text-muted transition-colors group-hover:text-text"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
