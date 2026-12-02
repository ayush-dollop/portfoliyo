"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Palette } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  DEFAULT_THEME,
  normalizeThemeId,
  THEMES,
  type ThemeId,
  type ThemeOption,
} from "@/lib/themes";
import { playUiSound } from "@/lib/sound";

const THEME_EVENT = "resume-theme-change";
const STORAGE_KEY = "resume-theme";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeId {
  return normalizeThemeId(window.localStorage.getItem(STORAGE_KEY));
}

export function useActiveTheme() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => DEFAULT_THEME
  );
  const [previewTheme, setPreviewTheme] = useState<ThemeId | null>(null);

  const displayedTheme = previewTheme ?? theme;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", displayedTheme);
  }, [displayedTheme]);

  const commitTheme = (
    next: ThemeId,
    origin?: { x: number; y: number }
  ) => {
    const apply = () => {
      window.localStorage.setItem(STORAGE_KEY, next);
      setPreviewTheme(null);
      document.documentElement.setAttribute("data-theme", next);
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    playUiSound("theme");

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    };

    if (
      !prefersReduced &&
      typeof docWithTransition.startViewTransition === "function"
    ) {
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 32;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = docWithTransition.startViewTransition(() => {
        apply();
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      return;
    }

    apply();
  };

  return {
    theme,
    displayedTheme,
    previewTheme,
    setPreviewTheme,
    commitTheme,
  };
}

function ThemeProportionCard({
  option,
  isSelected,
  isPreviewing,
  onSelect,
  onPreviewStart,
  onPreviewEnd,
  layoutIdPrefix,
}: {
  option: ThemeOption;
  isSelected: boolean;
  isPreviewing: boolean;
  onSelect: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onPreviewStart?: () => void;
  onPreviewEnd?: () => void;
  layoutIdPrefix: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onPreviewStart}
      onMouseLeave={onPreviewEnd}
      onFocus={onPreviewStart}
      onBlur={onPreviewEnd}
      aria-pressed={isSelected}
      className={`group relative w-full rounded-xl border p-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        isSelected
          ? "border-accent bg-bg-subtle/90"
          : isPreviewing
            ? "border-border-strong bg-bg-subtle/60"
            : "border-border bg-bg/70 hover:border-border-strong hover:bg-bg-subtle/40"
      }`}
    >
      {isSelected ? (
        <motion.span
          layoutId={`${layoutIdPrefix}-active-ring`}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-accent/60"
        />
      ) : null}

      {/* Mini Live UI Swatch + 60/30/10 Color Proportion Bar */}
      <div
        className="relative mb-2 overflow-hidden rounded-lg border p-2"
        style={{
          backgroundColor: option.colors.bg,
          borderColor:
            option.mode === "Light"
              ? "rgba(17,19,23,0.14)"
              : "rgba(255,255,255,0.12)",
        }}
      >
        <div className="flex items-center justify-between gap-1.5 mb-2">
          <div className="flex items-center gap-1">
            <span
              className="h-1.5 w-5 rounded-full"
              style={{ backgroundColor: option.colors.text, opacity: 0.85 }}
            />
            <span
              className="h-1.5 w-3 rounded-full"
              style={{ backgroundColor: option.colors.accent }}
            />
          </div>
          <span
            className="h-2.5 w-2.5 rounded-full ring-1 ring-white/20"
            style={{ backgroundColor: option.colors.accent }}
          />
        </div>

        {/* 60-30-10 Proportion Strip */}
        <div className="flex h-2 w-full overflow-hidden rounded-full ring-1 ring-black/15">
          <span
            className="h-full"
            style={{ width: "58%", backgroundColor: option.colors.bg }}
          />
          <span
            className="h-full"
            style={{ width: "28%", backgroundColor: option.colors.surface }}
          />
          <span
            className="h-full"
            style={{ width: "14%", backgroundColor: option.colors.accent }}
          />
        </div>
      </div>

      {/* Label Row */}
      <div className="flex items-center justify-between gap-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-xs font-semibold text-text">
              {option.shortName}
            </span>
            <span className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-[9px] uppercase text-text-muted border border-border">
              {option.mode}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[10px] text-text-muted">
            {option.description}
          </p>
        </div>

        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isSelected
              ? "border-accent bg-accent text-accent-foreground"
              : "border-border bg-bg-elevated text-transparent"
          }`}
        >
          <Check className="h-3 w-3" />
        </span>
      </div>
    </button>
  );
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const { theme, previewTheme, setPreviewTheme, commitTheme } = useActiveTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentOption =
    THEMES.find((t) => t.id === (previewTheme ?? theme)) ?? THEMES[0];

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewTheme(null);
        setOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setPreviewTheme(null);
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setPreviewTheme]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          if (open) setPreviewTheme(null);
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Theme Studio — current theme ${currentOption.name}`}
        data-cursor="THEME"
        className={`inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated text-text transition-all hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          compact ? "h-8 px-2.5" : "h-9 px-2.5 sm:px-3"
        }`}
      >
        {/* Dual Color Proportion Orb */}
        <span className="relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-border-strong overflow-hidden">
          <span
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${currentOption.colors.bg} 50%, ${currentOption.colors.accent} 50%)`,
            }}
          />
        </span>

        {!compact ? (
          <span className="hidden sm:inline font-mono text-[11px] font-medium text-text-muted">
            {currentOption.shortName}
          </span>
        ) : null}

        <ChevronDown
          className={`h-3 w-3 text-text-muted transition-transform duration-200 ${
            open ? "rotate-180 text-accent" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 6, scale: 0.96 }
            }
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Choose color theme"
            className="absolute right-0 top-full mt-3 z-[70] w-[290px] sm:w-[340px] rounded-2xl border border-border-strong bg-bg-elevated/95 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <Palette className="h-3.5 w-3.5 text-accent" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text">
                  Theme Studio
                </span>
              </div>
              <span className="font-mono text-[10px] text-text-muted">
                {previewTheme ? "Previewing..." : "Hover to preview"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((opt) => (
                <ThemeProportionCard
                  key={opt.id}
                  option={opt}
                  isSelected={theme === opt.id}
                  isPreviewing={previewTheme === opt.id}
                  layoutIdPrefix="desktop-theme"
                  onPreviewStart={() => setPreviewTheme(opt.id)}
                  onPreviewEnd={() => setPreviewTheme(null)}
                  onSelect={(e) => {
                    commitTheme(opt.id, { x: e.clientX, y: e.clientY });
                    setOpen(false);
                  }}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function MobileThemeGrid() {
  const { theme, commitTheme } = useActiveTheme();

  return (
    <div className="rounded-2xl border border-border bg-bg-elevated/70 p-3">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-text-muted">
          <Palette className="h-3 w-3 text-accent" />
          Color Theme
        </span>
        <span className="font-mono text-[10px] text-accent">
          {THEMES.find((t) => t.id === theme)?.shortName}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {THEMES.map((opt) => (
          <ThemeProportionCard
            key={opt.id}
            option={opt}
            isSelected={theme === opt.id}
            isPreviewing={false}
            layoutIdPrefix="mobile-theme"
            onSelect={(e) => commitTheme(opt.id, { x: e.clientX, y: e.clientY })}
          />
        ))}
      </div>
    </div>
  );
}
