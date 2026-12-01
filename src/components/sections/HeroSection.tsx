"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [localTime, setLocalTime] = useState<string>("");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, var(--accent-soft), transparent 72%)`;

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: resumeData.personal.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-10 border-b border-border"
    >
      {/* Architectural Grid + Subtle Mouse Spotlight */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgParallax }}
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
      />
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-85"
          style={{ background: spotlight }}
        />
      ) : null}

      {/* Top Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5"
        >
          {/* Availability Indicator */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-bg-elevated/90 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-text">
              {resumeData.personal.availability}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {resumeData.personal.shortLocation}
            </span>
            {localTime ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 border-l border-border pl-4">
                <span className="text-text-subtle">IST</span>
                <span className="text-text">{localTime}</span>
              </span>
            ) : null}
          </div>
        </motion.div>
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-mono text-xs uppercase tracking-[0.24em] text-accent mb-4"
            >
              Digital Resume · Edition 2027
            </motion.p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-semibold tracking-tight text-text leading-[0.98]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12 }}
                >
                  {resumeData.personal.name}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block font-serif italic font-normal text-text-muted"
                  initial={prefersReducedMotion ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.75, delay: 0.22 }}
                >
                  {resumeData.personal.role}.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-5 max-w-xl text-base sm:text-lg text-text-muted leading-relaxed"
            >
              {resumeData.personal.tagline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={() => scrollTo("projects")}
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={resumeData.personal.resumePdfPath}
                download="Ayush-Maali-Resume.pdf"
                data-cursor="PDF"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-elevated px-5 py-3 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("contact")}
                data-cursor="HELLO"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-4 py-3 text-sm font-medium text-text-muted transition-colors hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs text-text-muted"
            >
              <a
                href={resumeData.personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-text transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-accent" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={resumeData.personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-text transition-colors"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-accent" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Portrait Showcase (Taller, Auto-Adaptive) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto w-full max-w-[440px] lg:max-w-none overflow-hidden rounded-2xl border border-border bg-bg-elevated/85 p-2.5 backdrop-blur-md transition-colors hover:border-border-strong">
              <div className="relative w-full overflow-hidden rounded-xl bg-bg-subtle">
                <Image
                  src={resumeData.personal.avatarImage}
                  alt={`${resumeData.personal.name} — ${resumeData.personal.role}`}
                  width={0}
                  height={0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 440px, 460px"
                  priority
                  style={{ width: "100%", height: "auto" }}
                  className="block w-full h-auto max-h-[420px] sm:max-h-[470px] lg:max-h-[500px] xl:max-h-[540px] object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f4f2ed] backdrop-blur-md truncate">
                    {resumeData.personal.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] text-[#3ecf8e] backdrop-blur-md shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3ecf8e]" />
                    {resumeData.personal.shortLocation}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between text-xs font-mono text-text-subtle">
          <span>Scroll to explore dossier</span>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors"
          >
            <span>01 / About</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
