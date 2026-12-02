"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightSize?: number;
  tilt?: boolean;
  tiltStrength?: number;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightSize = 360,
  tilt = false,
  tiltStrength = 6,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28 });
  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${smoothX}px ${smoothY}px, var(--accent-soft), transparent 75%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(${spotlightSize * 0.65}px circle at ${smoothX}px ${smoothY}px, var(--accent), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt && rect.width > 0 && rect.height > 0) {
      const normX = (x / rect.width) * 2 - 1;
      const normY = (y / rect.height) * 2 - 1;
      rotateYRaw.set(normX * tiltStrength);
      rotateXRaw.set(-normY * tiltStrength);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt
          ? {
              transformPerspective: 950,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      {/* Reactive border aura */}
      <motion.div
        aria-hidden="true"
        style={{ background: borderGlowBg }}
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-30"
      />
      {/* Reactive surface spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
