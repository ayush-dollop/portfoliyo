"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  "data-cursor"?: string;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  as = "button",
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
  "data-cursor": dataCursor,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const x = useSpring(0, { stiffness: 280, damping: 22, mass: 0.4 });
  const y = useSpring(0, { stiffness: 280, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const content =
    as === "a" ? (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor={dataCursor}
        className={className}
      >
        {children}
      </a>
    ) : (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        data-cursor={dataCursor}
        className={className}
      >
        {children}
      </button>
    );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${hovered ? "z-10" : ""}`}
    >
      {content}
    </motion.div>
  );
}
