"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { resumeData } from "@/data/resume";

export function PrintResumeActions() {
  return (
    <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-bg-elevated p-4">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-xs font-medium text-text hover:border-border-strong"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg px-4 py-2 text-xs font-medium text-text hover:border-accent hover:text-accent"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save PDF</span>
        </button>

        <a
          href={resumeData.personal.resumePdfPath}
          download="Ayush-Maali-Resume.pdf"
          className="inline-flex items-center gap-2 rounded-full bg-text px-4 py-2 text-xs font-medium text-bg"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
