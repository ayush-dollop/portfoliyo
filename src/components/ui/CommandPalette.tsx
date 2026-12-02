"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Download,
  FileText,
  Palette,
  Search,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { resumeData } from "@/data/resume";
import { THEMES, type ThemeId } from "@/lib/themes";
import { useActiveTheme } from "@/components/ui/ThemeToggle";
import {
  isSoundEnabled,
  playUiSound,
  setSoundEnabled,
  subscribeSound,
} from "@/lib/sound";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

interface CommandItem {
  id: string;
  group: "Navigate" | "Actions" | "Themes";
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-command-palette"));
  }
}

export function openDossierTerminal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-dossier-terminal"));
  }
}

export function CommandPalette() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { theme, commitTheme } = useActiveTheme();
  const soundOn = useSyncExternalStore(
    subscribeSound,
    isSoundEnabled,
    () => false
  );

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedToast, setCopiedToast] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) playUiSound("open");
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };

    const onCustomOpen = () => {
      playUiSound("open");
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open, closePalette]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const scrollToSection = useCallback(
    (id: string) => {
      closePalette();
      playUiSound("pop");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(`/#${id}`);
      }
    },
    [closePalette, router]
  );

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      { id: "hero", label: "Jump to Intro / Hero", hint: "00" },
      { id: "about", label: "Jump to About Me", hint: "01" },
      { id: "skills", label: "Jump to Technical Skills", hint: "02" },
      { id: "experience", label: "Jump to Experience", hint: "03" },
      { id: "projects", label: "Jump to Featured Projects", hint: "04" },
      { id: "education", label: "Jump to Education", hint: "05" },
      { id: "contact", label: "Jump to Contact", hint: "06" },
    ].map((sec) => ({
      id: `nav-${sec.id}`,
      group: "Navigate",
      label: sec.label,
      hint: sec.hint,
      keywords: `navigate section ${sec.id} ${sec.label}`,
      icon: <ArrowRight className="h-4 w-4 text-accent" />,
      run: () => scrollToSection(sec.id),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "open-terminal",
        group: "Actions",
        label: "Open Interactive Developer Terminal",
        hint: "Ctrl+`",
        keywords: "terminal cli bash console commands whoami stack",
        icon: <Terminal className="h-4 w-4 text-accent" />,
        run: () => {
          closePalette();
          openDossierTerminal();
        },
      },
      {
        id: "copy-email",
        group: "Actions",
        label: `Copy Email (${resumeData.personal.email})`,
        hint: "Clipboard",
        keywords: "copy email mail contact address",
        icon: <Copy className="h-4 w-4 text-accent" />,
        run: () => {
          void navigator.clipboard?.writeText(resumeData.personal.email);
          playUiSound("success");
          setCopiedToast(true);
          window.setTimeout(() => setCopiedToast(false), 1800);
          closePalette();
        },
      },
      {
        id: "download-pdf",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "PDF",
        keywords: "download resume cv pdf",
        icon: <Download className="h-4 w-4 text-accent" />,
        run: () => {
          playUiSound("pop");
          const a = document.createElement("a");
          a.href = resumeData.personal.resumePdfPath;
          a.download = "Ayush-Maali-Resume.pdf";
          a.click();
          closePalette();
        },
      },
      {
        id: "open-resume-page",
        group: "Actions",
        label: "Open Printable Resume View",
        hint: "/resume",
        keywords: "resume print cv page",
        icon: <FileText className="h-4 w-4 text-accent" />,
        run: () => {
          playUiSound("pop");
          closePalette();
          router.push("/resume");
        },
      },
      {
        id: "toggle-sound",
        group: "Actions",
        label: soundOn ? "Mute UI Tactile Sounds" : "Enable UI Tactile Sounds",
        hint: soundOn ? "Active" : "Muted",
        keywords: "sound audio mute unmute click",
        icon: soundOn ? (
          <Volume2 className="h-4 w-4 text-accent" />
        ) : (
          <VolumeX className="h-4 w-4 text-text-muted" />
        ),
        run: () => {
          const next = !soundOn;
          setSoundEnabled(next);
          if (next) playUiSound("success");
          closePalette();
        },
      },
      {
        id: "open-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "External",
        keywords: "github code repos profile",
        icon: <GitHubIcon className="h-4 w-4 text-accent" />,
        run: () => {
          playUiSound("pop");
          window.open(
            resumeData.personal.links.github,
            "_blank",
            "noopener,noreferrer"
          );
          closePalette();
        },
      },
      {
        id: "open-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "External",
        keywords: "linkedin profile connect",
        icon: <LinkedInIcon className="h-4 w-4 text-accent" />,
        run: () => {
          playUiSound("pop");
          window.open(
            resumeData.personal.links.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
          closePalette();
        },
      },
    ];

    const themeItems: CommandItem[] = THEMES.map((opt) => ({
      id: `theme-${opt.id}`,
      group: "Themes",
      label: `Theme: ${opt.name}`,
      hint: theme === opt.id ? "Active" : opt.mode,
      keywords: `theme color palette ${opt.name} ${opt.shortName} ${opt.mode}`,
      icon: (
        <span
          className="h-4 w-4 rounded-full border border-border-strong shrink-0"
          style={{
            background: `linear-gradient(135deg, ${opt.colors.bg} 50%, ${opt.colors.accent} 50%)`,
          }}
        />
      ),
      run: () => {
        commitTheme(opt.id as ThemeId);
        closePalette();
      },
    }));

    return [...actionItems, ...navItems, ...themeItems];
  }, [closePalette, commitTheme, router, scrollToSection, soundOn, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[safeActiveIndex];
      if (target) target.run();
    }
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closePalette}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: -12, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.97 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Command Palette"
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated/95 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-accent" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command, jump to section, or switch theme..."
                  className="w-full bg-transparent text-sm text-text placeholder:text-text-subtle focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closePalette}
                  aria-label="Close command palette"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-text-muted hover:text-text"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Command List */}
              <div className="max-h-[55vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-10 text-center font-mono text-xs text-text-muted">
                    No matching commands for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filtered.map((item, idx) => {
                      const isActive = idx === safeActiveIndex;
                      const prevGroup =
                        idx > 0 ? filtered[idx - 1].group : null;
                      const showGroupHeader = item.group !== prevGroup;

                      return (
                        <div key={item.id}>
                          {showGroupHeader ? (
                            <div className="px-3 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-widest text-text-subtle flex items-center gap-1.5">
                              {item.group === "Themes" ? (
                                <Palette className="h-3 w-3 text-accent" />
                              ) : item.group === "Actions" ? (
                                <Command className="h-3 w-3 text-accent" />
                              ) : null}
                              <span>{item.group}</span>
                            </div>
                          ) : null}
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => item.run()}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                              isActive
                                ? "bg-accent-soft text-text border border-accent/30"
                                : "border border-transparent text-text-muted hover:bg-bg-subtle/60 hover:text-text"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="shrink-0">{item.icon}</span>
                              <span className="truncate font-medium text-text">
                                {item.label}
                              </span>
                            </div>
                            {item.hint ? (
                              <span className="shrink-0 rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-text-muted">
                                {item.hint}
                              </span>
                            ) : null}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer Hints */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-bg/60 px-4 py-2.5 font-mono text-[10px] text-text-subtle">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Execute</span>
                  <span>Esc Close</span>
                </div>
                <span className="text-accent">Ayush Dossier · ⌘K</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Subtle Toast for Clipboard Copy */}
      <AnimatePresence>
        {copiedToast ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-[110] inline-flex items-center gap-2 rounded-full border border-accent/40 bg-bg-elevated px-4 py-2 font-mono text-xs text-text shadow-xl backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5 text-accent" />
            <span>Email copied to clipboard</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
