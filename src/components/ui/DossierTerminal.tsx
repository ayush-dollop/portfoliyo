"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { THEMES, type ThemeId } from "@/lib/themes";
import { useActiveTheme } from "@/components/ui/ThemeToggle";
import { playUiSound } from "@/lib/sound";

interface LogEntry {
  id: number;
  command?: string;
  lines: string[];
  accent?: boolean;
}

const QUICK_COMMANDS = [
  "whoami",
  "stack",
  "projects",
  "experience",
  "contact",
  "theme amber",
  "help",
];

export function DossierTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const { commitTheme } = useActiveTheme();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      accent: true,
      lines: [
        `Ayush Maali · Interactive Engineering Dossier v2.7`,
        `Type 'help' or click a quick command below to inspect profile, stack, or switch themes.`,
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  const closeTerminal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "`") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) playUiSound("open");
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closeTerminal();
      }
    };

    const onCustomOpen = () => {
      playUiSound("open");
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-dossier-terminal", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-dossier-terminal", onCustomOpen);
    };
  }, [open, closeTerminal]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, open]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    playUiSound("pop");
    setHistory((prev) => [cmd, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];

    if (base === "clear" || base === "cls") {
      setLogs([]);
      return;
    }

    if (base === "exit" || base === "quit") {
      closeTerminal();
      return;
    }

    let lines: string[] = [];
    let accent = false;

    if (base === "help") {
      lines = [
        "Available commands:",
        "  whoami       → Developer bio, role & availability",
        "  stack        → Core frontend, backend, database & AI stack",
        "  projects     → Highlighted full-stack builds",
        "  experience   → Internship & MERN training timeline",
        "  contact      → Email, phone & location (use 'copy' to copy email)",
        "  copy         → Copy email address to clipboard",
        "  theme <name> → Switch theme (carbon | paper | cobalt | amber)",
        "  clear / exit → Clear terminal or close window",
      ];
    } else if (base === "whoami") {
      accent = true;
      lines = [
        `${resumeData.personal.name} — ${resumeData.personal.role}`,
        `Location : ${resumeData.personal.location}`,
        `Status   : ${resumeData.personal.availability}`,
        `Focus    : ${resumeData.personal.tagline}`,
      ];
    } else if (base === "stack" || base === "skills") {
      lines = resumeData.skillCategories.map(
        (cat) =>
          `[${cat.index}] ${cat.label}: ${cat.items.map((i) => i.name).join(", ")}`
      );
    } else if (base === "projects") {
      lines = resumeData.projects.flatMap((p) => [
        `• [${p.index}] ${p.title} (${p.category})`,
        `  Stack: ${p.technologies.join(", ")}`,
      ]);
    } else if (base === "experience" || base === "exp") {
      lines = resumeData.experiences.flatMap((e) => [
        `• ${e.company} — ${e.role} (${e.duration})`,
        `  ${e.summary}`,
      ]);
    } else if (base === "contact") {
      lines = [
        `Email    : ${resumeData.personal.email}`,
        `Phone    : ${resumeData.personal.phone}`,
        `GitHub   : ${resumeData.personal.links.github}`,
        `LinkedIn : ${resumeData.personal.links.linkedin}`,
      ];
    } else if (base === "copy") {
      void navigator.clipboard?.writeText(resumeData.personal.email);
      playUiSound("success");
      accent = true;
      lines = [`✓ Copied ${resumeData.personal.email} to clipboard.`];
    } else if (base === "theme") {
      const target = parts[1] as ThemeId | undefined;
      const found = THEMES.find((t) => t.id === target);
      if (found) {
        commitTheme(found.id);
        accent = true;
        lines = [`✓ Switched active theme to ${found.name} (${found.mode}).`];
      } else {
        lines = [
          `Usage: theme <carbon|paper|cobalt|amber>`,
          `Available: ${THEMES.map((t) => t.id).join(", ")}`,
        ];
      }
    } else {
      lines = [
        `Command not found: '${cmd}'. Type 'help' to see available commands.`,
      ];
    }

    setLogs((prev) => [
      ...prev,
      { id: nextId.current++, command: cmd, lines, accent },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closeTerminal}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.97 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive Developer Terminal"
            className="flex h-[75vh] max-h-[560px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated/95 shadow-[0_28px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between border-b border-border bg-bg/80 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <TerminalIcon className="h-3.5 w-3.5 text-accent" />
                  ayush@dossier:~
                </span>
              </div>
              <button
                type="button"
                onClick={closeTerminal}
                aria-label="Close terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-bg-elevated text-text-muted hover:text-text"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-bg-subtle/40 px-4 py-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle mr-1">
                Quick:
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-3"
            >
              {logs.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.command ? (
                    <div className="flex items-center gap-2 text-text">
                      <span className="text-accent">❯</span>
                      <span>{entry.command}</span>
                    </div>
                  ) : null}
                  <div
                    className={`space-y-0.5 pl-4 ${
                      entry.accent ? "text-accent" : "text-text-muted"
                    }`}
                  >
                    {entry.lines.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border bg-bg/70 px-4 py-3 font-mono text-xs"
            >
              <span className="text-accent font-semibold">❯</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter command (e.g. whoami, stack, theme cobalt, help)..."
                className="w-full bg-transparent text-text placeholder:text-text-subtle focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
