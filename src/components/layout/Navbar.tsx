"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Command,
  FileText,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { resumeData } from "@/data/resume";
import { MobileThemeGrid, ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  openCommandPalette,
  openDossierTerminal,
} from "@/components/ui/CommandPalette";
import {
  isSoundEnabled,
  playUiSound,
  setSoundEnabled,
  speakSection,
  subscribeSound,
} from "@/lib/sound";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SCROLLED_ITEMS = [{ id: "hero", label: "Intro" }, ...NAV_ITEMS];

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const soundOn = useSyncExternalStore(
    subscribeSound,
    isSoundEnabled,
    () => false
  );
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasInteractedRef = useRef(false);
  const lastSpokenSectionRef = useRef<string>("hero");

  useEffect(() => {
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };
    window.addEventListener("pointerdown", markInteracted, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", markInteracted, {
      passive: true,
      once: true,
    });
    return () => {
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, []);

  useEffect(() => {
    if (!soundOn || !hasInteractedRef.current) return;
    if (activeSection === lastSpokenSectionRef.current) return;

    const timer = window.setTimeout(() => {
      lastSpokenSectionRef.current = activeSection;
      speakSection(activeSection);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [activeSection, soundOn]);

  const toggleSound = () => {
    hasInteractedRef.current = true;
    const next = !soundOn;
    setSoundEnabled(next);
    if (next) {
      playUiSound("pop");
      lastSpokenSectionRef.current = activeSection;
      speakSection(activeSection);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    hasInteractedRef.current = true;
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeLabel =
    SCROLLED_ITEMS.find((item) => item.id === activeSection)?.label ?? "Intro";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        <div
          className={`mx-auto px-4 sm:px-6 lg:px-8 transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "max-w-[94%] sm:max-w-xl md:max-w-[660px]" : "max-w-6xl"
          }`}
        >
          <motion.nav
            layout={!prefersReducedMotion}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            aria-label="Primary Navigation"
            className={`flex items-center justify-between rounded-full border transition-colors duration-300 ${
              scrolled
                ? "px-2.5 sm:px-3 py-1.5 border-border-strong bg-[var(--surface-glass)] backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.38)]"
                : "px-3 sm:px-4 py-2 border-border bg-bg-elevated/70 backdrop-blur-md"
            }`}
          >
            {/* Brand Mark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("hero");
              }}
              className="group flex items-center gap-2.5 pl-1 pr-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full shrink-0"
            >
              <span
                className={`flex items-center justify-center rounded-full border border-border-strong bg-bg font-mono font-semibold text-text transition-all group-hover:border-accent group-hover:text-accent ${
                  scrolled ? "h-7 w-7 text-[11px]" : "h-8 w-8 text-xs"
                }`}
              >
                {resumeData.personal.initials}
              </span>
              <span
                className={`font-medium tracking-tight text-text transition-all ${
                  scrolled
                    ? "hidden sm:inline text-xs md:text-[13px]"
                    : "hidden sm:inline md:hidden lg:inline text-sm"
                }`}
              >
                {resumeData.personal.name}
              </span>
            </a>

            {/* Desktop Nav: Full links at top, Dynamic Pill + Dots when scrolled */}
            {!scrolled ? (
              <div className="hidden md:flex items-center gap-1 rounded-full bg-bg/50 p-1 border border-border">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`relative px-2 lg:px-3.5 py-1.5 text-[11px] lg:text-xs font-medium rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive ? "text-text" : "text-text-muted hover:text-text"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-bg-elevated border border-border-strong shadow-sm"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="hidden md:flex items-center gap-1 px-1"
              >
                {SCROLLED_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  const isHovered = hoveredDot === item.id;

                  return (
                    <div key={item.id} className="relative flex items-center">
                      <motion.a
                        layout={!prefersReducedMotion}
                        href={`#${item.id}`}
                        aria-label={`Jump to ${item.label}`}
                        onMouseEnter={() => setHoveredDot(item.id)}
                        onMouseLeave={() => setHoveredDot(null)}
                        onFocus={() => setHoveredDot(item.id)}
                        onBlur={() => setHoveredDot(null)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className={`relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isActive
                            ? "bg-bg-subtle/95 border border-border-strong px-3.5 py-1.5 text-xs font-medium text-text shadow-sm"
                            : "h-7 w-6 text-text-subtle hover:text-text"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            key={`label-${item.id}`}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, scale: 0.9 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.18 }}
                            className="whitespace-nowrap"
                          >
                            {item.label}
                          </motion.span>
                        ) : (
                          <span
                            className={`block rounded-full transition-all duration-200 ${
                              isHovered
                                ? "h-2 w-2 bg-accent scale-110"
                                : "h-1.5 w-1.5 bg-text-subtle/65"
                            }`}
                          />
                        )}
                      </motion.a>

                      {/* Hover Tooltip for Inactive Dots */}
                      <AnimatePresence>
                        {!isActive && isHovered ? (
                          <motion.span
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            transition={{ duration: 0.14 }}
                            className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border-strong bg-bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-medium text-text shadow-lg"
                          >
                            {item.label}
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* Mobile Scrolled Active Section Pill */}
            {scrolled ? (
              <div className="flex md:hidden items-center">
                <span className="rounded-full border border-border-strong bg-bg-subtle/90 px-3 py-1 font-mono text-[11px] font-medium text-text">
                  {activeLabel}
                </span>
              </div>
            ) : null}

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openCommandPalette()}
                aria-label="Open command palette"
                data-cursor="⌘K"
                className={`hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-bg-elevated text-text-muted transition-colors hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  scrolled ? "h-8 w-8" : "h-9 w-9 lg:w-auto lg:px-2.5"
                }`}
              >
                <Command className="h-3 w-3 text-accent" />
                {!scrolled ? (
                  <span className="hidden lg:inline font-mono text-[10px]">⌘K</span>
                ) : null}
              </button>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
                data-cursor={soundOn ? "MUTE" : "AUDIO"}
                className={`inline-flex items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted transition-colors hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  scrolled ? "h-8 w-8" : "h-9 w-9"
                }`}
              >
                {soundOn ? (
                  <Volume2 className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
              </button>

              <ThemeToggle compact={scrolled} />

              <Link
                href="/resume"
                data-cursor="OPEN"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-text text-xs font-medium text-bg transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  scrolled ? "px-3.5 py-1.5" : "px-3.5 py-1.5"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
                {!scrolled ? <ArrowUpRight className="h-3.5 w-3.5" /> : null}
              </Link>

              {/* Animated Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className="inline-flex md:hidden h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-border bg-bg-elevated text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <motion.span
                  animate={
                    mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.2 }}
                  className="h-0.5 w-4 rounded-full bg-current origin-center"
                />
                <motion.span
                  animate={
                    mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.2 }}
                  className="h-0.5 w-4 rounded-full bg-current origin-center"
                />
              </button>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden bg-bg/95 backdrop-blur-xl overflow-y-auto"
          >
            <div className="flex min-h-full flex-col justify-between gap-6 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`group flex items-baseline justify-between border-b border-border py-3.5 text-2xl font-medium tracking-tight ${
                      activeSection === item.id ? "text-accent" : "text-text"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-text-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openCommandPalette();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg-elevated px-3 py-2.5 font-mono text-xs text-text"
                  >
                    <Command className="h-3.5 w-3.5 text-accent" />
                    <span>Command ⌘K</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openDossierTerminal();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg-elevated px-3 py-2.5 font-mono text-xs text-text"
                  >
                    <Terminal className="h-3.5 w-3.5 text-accent" />
                    <span>Terminal</span>
                  </button>
                </div>
                <MobileThemeGrid />
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-text px-5 py-3.5 text-sm font-medium text-bg"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open Printable Resume</span>
                </Link>
                <p className="text-center font-mono text-xs text-text-muted">
                  {resumeData.personal.shortLocation} ·{" "}
                  {resumeData.personal.email}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
