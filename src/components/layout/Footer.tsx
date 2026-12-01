"use client";

import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { resumeData } from "@/data/resume";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-bg-elevated/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border-strong font-mono text-[11px] font-semibold text-text">
                {resumeData.personal.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight text-text">
                {resumeData.personal.name}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-text-muted">
              © 2027 {resumeData.personal.name}. Crafted with Next.js, TypeScript & Motion.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={resumeData.personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted transition-colors hover:border-border-strong hover:text-text"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={resumeData.personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted transition-colors hover:border-border-strong hover:text-text"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${resumeData.personal.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted transition-colors hover:border-border-strong hover:text-text"
            >
              <Mail className="h-4 w-4" />
            </a>

            <MagneticButton
              onClick={scrollToTop}
              aria-label="Back to top"
              data-cursor="TOP"
              className="ml-1 inline-flex h-10 items-center gap-2 rounded-full border border-border-strong bg-bg-elevated px-4 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
