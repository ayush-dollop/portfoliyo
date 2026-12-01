import type { Metadata } from "next";
import { resumeData } from "@/data/resume";
import { PrintResumeActions } from "@/components/ui/PrintResumeActions";

export const metadata: Metadata = {
  title: `Resume — ${resumeData.personal.name}`,
  description: `Printable digital resume of ${resumeData.personal.name}, ${resumeData.personal.role}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg py-8 sm:py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <PrintResumeActions />

        {/* Printable Sheet */}
        <article className="rounded-2xl border border-border bg-white text-[#111317] p-6 sm:p-10 shadow-xl print:border-0 print:p-0 print:shadow-none">
          <header className="border-b-2 border-[#111317] pb-4">
            <h1 className="text-3xl font-bold tracking-tight uppercase">
              {resumeData.personal.name}
            </h1>
            <p className="mt-1 text-base font-medium text-[#374151]">
              {resumeData.personal.role}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#374151]">
              <span>{resumeData.personal.phone}</span>
              <a
                href={`mailto:${resumeData.personal.email}`}
                className="underline"
              >
                {resumeData.personal.email}
              </a>
              <span>{resumeData.personal.location}</span>
              <a
                href={resumeData.personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-medium underline"
              >
                LinkedIn
              </a>
              <a
                href={resumeData.personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-medium underline"
              >
                GitHub
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-5">
            <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-wider text-[#111317]">
              Professional Summary
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#1f2937]">
              {resumeData.personal.summary}
            </p>
          </section>

          {/* Experience & Training */}
          <section className="mt-5">
            <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-wider text-[#111317]">
              Experience & Training
            </h2>
            <div className="mt-3 space-y-4">
              {resumeData.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#111317]">
                      {exp.company}
                    </h3>
                    <span className="text-xs font-medium text-[#4b5563]">
                      {exp.location} | {exp.duration}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#1f2937]">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-wider text-[#111317]">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {resumeData.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#111317]">
                      {proj.title}
                    </h3>
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-700 font-medium underline"
                    >
                      Project Link
                    </a>
                  </div>
                  <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#1f2937]">
                    {proj.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-5">
            <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-wider text-[#111317]">
              Education
            </h2>
            <div className="mt-2.5 space-y-2.5">
              {resumeData.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-[#111317]">
                      {edu.institution}
                    </div>
                    <div className="text-[#374151]">{edu.degree}</div>
                  </div>
                  <div className="font-medium text-[#374151]">
                    {edu.duration}
                    {edu.score ? ` | ${edu.score}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-5">
            <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-wider text-[#111317]">
              Technical Skills
            </h2>
            <div className="mt-2.5 space-y-1 text-xs text-[#1f2937]">
              {resumeData.skillCategories.map((cat) => (
                <div key={cat.id} className="flex flex-wrap gap-1">
                  <span className="font-bold text-[#111317] sm:min-w-[165px]">
                    {cat.label}:
                  </span>
                  <span>{cat.items.map((i) => i.name).join(", ")}</span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
