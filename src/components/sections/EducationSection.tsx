"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { resumeData } from "@/data/resume";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-b border-border scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic"
          accentWord="foundation."
          description="Formal computer applications degree and secondary science education."
        />

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border"
          />

          <div className="space-y-6">
            {resumeData.education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.06}>
                <div className="relative group">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 sm:-left-10 top-6 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-border-strong bg-bg group-hover:border-accent transition-colors"
                  >
                    <GraduationCap className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent" />
                  </span>

                  <SpotlightCard className="rounded-2xl border border-border bg-bg-elevated p-5 sm:p-7 transition-colors hover:border-border-strong">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs text-accent">
                          {edu.index}
                        </span>
                        <h3 className="mt-1 text-lg sm:text-xl font-semibold text-text">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm text-text-muted">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="flex sm:flex-col sm:items-end gap-2 shrink-0">
                        <span className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-xs text-text">
                          {edu.duration}
                        </span>
                        <div className="flex items-center gap-3 font-mono text-xs text-text-muted">
                          {edu.score ? (
                            <span className="text-accent font-semibold">
                              Score: {edu.score}
                            </span>
                          ) : null}
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-text-subtle" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
