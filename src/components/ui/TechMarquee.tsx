"use client";

import { useReducedMotion } from "framer-motion";
import { playUiSound } from "@/lib/sound";

const ROW_ONE = [
  "React.js",
  "Next.js",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "RESTful APIs",
  "JWT & RBAC",
];

const ROW_TWO = [
  "MongoDB",
  "MySQL",
  "Redis",
  "BullMQ Queues",
  "Socket.IO",
  "Whisper ASR",
  "FFmpeg Pipelines",
  "Figma to Code",
];

function MarqueeChip({
  label,
  duplicate = false,
}: {
  label: string;
  duplicate?: boolean;
}) {
  const scrollToSkills = () => {
    playUiSound("tick");
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={scrollToSkills}
      tabIndex={duplicate ? -1 : undefined}
      aria-hidden={duplicate ? true : undefined}
      data-cursor="STACK"
      className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-bg-elevated/85 px-4 py-2 font-mono text-xs text-text-muted transition-all hover:border-accent/60 hover:bg-accent-soft hover:text-text"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent/70 transition-transform group-hover:scale-125 group-hover:bg-accent" />
      <span>{label}</span>
    </button>
  );
}

function MarqueeTrackHalf({
  items,
  prefix,
  isDuplicateHalf = false,
}: {
  items: string[];
  prefix: string;
  isDuplicateHalf?: boolean;
}) {
  // Repeat items 3x per half so even 2560px+ ultrawide screens never show an empty tail
  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-hidden={isDuplicateHalf ? true : undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {repeated.map((item, idx) => (
        <MarqueeChip
          key={`${prefix}-${item}-${idx}`}
          label={item}
          duplicate={isDuplicateHalf || idx >= items.length}
        />
      ))}
    </div>
  );
}

export function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Core Technology Stack"
        className="border-b border-border bg-bg-elevated/30 py-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-4 sm:px-6 lg:px-8">
          {[...ROW_ONE, ...ROW_TWO].map((item) => (
            <MarqueeChip key={item} label={item} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Core Technology Stack"
      className="marquee-group relative overflow-hidden border-b border-border bg-bg-elevated/25 py-6 sm:py-7 select-none"
    >
      {/* Left & Right Gradient Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-bg to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-bg to-transparent"
      />

      <div className="space-y-3">
        <div className="flex w-max animate-marquee-left">
          <MarqueeTrackHalf items={ROW_ONE} prefix="r1-a" />
          <MarqueeTrackHalf items={ROW_ONE} prefix="r1-b" isDuplicateHalf />
        </div>

        <div className="flex w-max animate-marquee-right">
          <MarqueeTrackHalf items={ROW_TWO} prefix="r2-a" />
          <MarqueeTrackHalf items={ROW_TWO} prefix="r2-b" isDuplicateHalf />
        </div>
      </div>
    </section>
  );
}
