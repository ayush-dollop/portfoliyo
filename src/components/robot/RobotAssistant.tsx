"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Component, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { RobotFallback } from "@/components/robot/RobotFallback";
import { RobotScene } from "@/components/robot/RobotScene";
import { useActivePortfolioSection } from "@/components/robot/useActivePortfolioSection";
import type { PortfolioSectionId } from "@/components/robot/robotAnimationController";

const SECTION_POPUP: Record<
  PortfolioSectionId,
  { tag: string; label: string }
> = {
  hero: { tag: "00", label: "Online · Ready" },
  about: { tag: "01", label: "Hey! About Me" },
  skills: { tag: "02", label: "Scanning Skills..." },
  experience: { tag: "03", label: "Work Mode" },
  projects: { tag: "04", label: "Projects ←" },
  education: { tag: "05", label: "Thinking..." },
  contact: { tag: "06", label: "Let's Connect!" },
};

interface ErrorBoundaryState {
  hasError: boolean;
}

class RobotErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("[RobotAssistant] Falling back to animated SVG:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function subscribeNoop() {
  return () => {};
}

function getWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function RobotAssistant() {
  const activeSection = useActivePortfolioSection();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSupport,
    () => false
  );
  const [contextFailed, setContextFailed] = useState(false);

  // Drag anywhere on screen (defaults to 0,0 = anchored bottom-right)
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const el = containerRef.current;
    const width = el?.offsetWidth ?? 160;
    const height = el?.offsetHeight ?? 160;
    const margin = 12;

    const minX = -(window.innerWidth - width - margin * 2);
    const maxX = 4;
    const minY = -(window.innerHeight - height - margin * 2 - 44);
    const maxY = 4;

    const nextX = Math.max(
      minX,
      Math.min(maxX, drag.originX + (e.clientX - drag.startX))
    );
    const nextY = Math.max(
      minY,
      Math.min(maxY, drag.originY + (e.clientY - drag.startY))
    );

    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current?.pointerId === e.pointerId) {
      dragStateRef.current = null;
      setIsDragging(false);
    }
  };

  const popup = SECTION_POPUP[activeSection];

  return (
    <motion.div
      ref={containerRef}
      data-robot-section={activeSection}
      data-cursor="DRAG"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={
        isDragging
          ? { duration: 0 }
          : { type: "spring", stiffness: 280, damping: 26 }
      }
      title="Drag to move anywhere • Double-click to reset"
      className={`fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 h-[108px] w-[108px] sm:h-[140px] sm:w-[140px] lg:h-[168px] lg:w-[168px] select-none touch-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Dynamic Section Popup Badge */}
      <div className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 6, scale: 0.9 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -4, scale: 0.92 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/45 bg-bg-elevated/92 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-medium text-text shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="motion-reduce:animate-none animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-accent">{popup.tag}</span>
            <span>{popup.label}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3D Robot Viewport (or Animated SVG Fallback) */}
      <div className="h-full w-full">
        <RobotErrorBoundary
          fallback={<RobotFallback activeSection={activeSection} />}
        >
          {webglSupported && !contextFailed ? (
            <RobotScene
              activeSection={activeSection}
              reducedMotion={prefersReducedMotion}
              onPersistentContextLoss={() => setContextFailed(true)}
            />
          ) : (
            <RobotFallback activeSection={activeSection} />
          )}
        </RobotErrorBoundary>
      </div>
    </motion.div>
  );
}
