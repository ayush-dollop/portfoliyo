"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribePointerFine(callback: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.3 });

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) return;

    let rafId = 0;
    let lastX = -100;
    let lastY = -100;
    let lastTarget: EventTarget | null = null;

    const handleMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target;

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        mouseX.set(lastX);
        mouseY.set(lastY);
        setVisible(true);

        const target = lastTarget as HTMLElement | null;
        const interactive = target?.closest(
          "[data-cursor], a, button, input, textarea, [role='button']"
        ) as HTMLElement | null;

        if (interactive) {
          setIsPointer(true);
          setCursorLabel(interactive.getAttribute("data-cursor"));
        } else {
          setIsPointer(false);
          setCursorLabel(null);
        }
      });
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isFinePointer, mouseX, mouseY, prefersReducedMotion]);

  if (!isFinePointer || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden lg:block"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        animate={{
          width: cursorLabel ? 64 : isPointer ? 34 : 14,
          height: cursorLabel ? 28 : isPointer ? 34 : 14,
          borderRadius: 9999,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center border transition-colors ${
          cursorLabel
            ? "border-accent bg-accent text-accent-foreground shadow-lg"
            : isPointer
              ? "border-accent/70 bg-accent/10 backdrop-blur-[1px]"
              : "border-text/40 bg-text/80"
        }`}
      >
        {cursorLabel ? (
          <span className="font-mono text-[10px] font-semibold tracking-wider uppercase">
            {cursorLabel}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
