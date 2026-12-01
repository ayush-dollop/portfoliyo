"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { useEffect, useState } from "react";
import { resumeData, type ProjectItem } from "@/data/resume";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-border scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Featured Projects"
          title="Selected full-stack"
          accentWord="builds."
          description="Editorial showcase of real-time MERN applications, interactive dashboards, and secure API integrations."
        />

        <div className="space-y-12 sm:space-y-16">
          {resumeData.projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal key={project.id} delay={0.05}>
                <article className="group rounded-3xl border border-border bg-bg-elevated/75 p-5 sm:p-8 lg:p-10 transition-colors hover:border-border-strong">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Interactive Visual Preview */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.015 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        onClick={() => setSelectedProject(project)}
                        data-cursor="VIEW"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        aria-label={`Inspect ${project.title} details`}
                        className="relative h-[290px] sm:h-[330px] w-full cursor-pointer rounded-2xl border border-border bg-bg-subtle/60 p-3 sm:p-4 overflow-hidden transition-colors group-hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <ProjectPreview type={project.previewType} />
                      </motion.div>
                    </div>

                    {/* Editorial Content */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-mono text-xs text-accent">
                          Project {project.index}
                        </span>
                        <span className="h-px w-6 bg-border-strong" />
                        <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {/* Key Metrics Strip */}
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="min-w-0 rounded-xl border border-border bg-bg p-3"
                          >
                            <div className="font-mono text-[10px] uppercase tracking-wider text-text-subtle">
                              {metric.label}
                            </div>
                            <div className="mt-1 text-xs font-semibold text-text truncate">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] text-text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <MagneticButton
                          onClick={() => setSelectedProject(project)}
                          data-cursor="READ"
                          className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-2.5 text-xs font-medium text-bg transition-transform hover:scale-[1.02]"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          <span>Architecture & Details</span>
                        </MagneticButton>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-bg px-4 py-2.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={project.liveUrl}
                          onClick={(e) => {
                            if (project.liveUrl.startsWith("#")) {
                              e.preventDefault();
                              setSelectedProject(project);
                            }
                          }}
                          target={
                            project.liveUrl.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            project.liveUrl.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-4 py-2.5 text-xs font-medium text-text-muted transition-colors hover:border-border-strong hover:text-text"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Preview</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-strong bg-bg-elevated p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                <div>
                  <span className="font-mono text-xs text-accent">
                    Project {selectedProject.index} · {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl sm:text-3xl font-semibold text-text"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-text-muted hover:text-text"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 h-[260px]">
                <ProjectPreview type={selectedProject.previewType} />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-text-subtle mb-3">
                  Implemented Features & Architecture
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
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

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
