"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { PortfolioSectionId } from "@/components/robot/robotAnimationController";

export function RobotFallback({
  activeSection = "hero",
}: {
  activeSection?: PortfolioSectionId;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const svgRef = useRef<SVGSVGElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;

    const handleMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const rect = svgRef.current?.getBoundingClientRect();
        const cx = rect ? rect.left + rect.width / 2 : window.innerWidth - 100;
        const cy = rect ? rect.top + rect.height / 2 : window.innerHeight - 100;
        const nx = Math.max(
          -1,
          Math.min(1, (latestX - cx) / Math.max(window.innerWidth * 0.35, 200))
        );
        const ny = Math.max(
          -1,
          Math.min(1, (latestY - cy) / Math.max(window.innerHeight * 0.35, 200))
        );
        setEyeOffset({ x: nx * 6.5, y: ny * 4.5 });
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [prefersReducedMotion]);

  // Shoulder & Elbow rotations (clockwise = +, counter-clockwise = -, pivoted cleanly around 0,0)
  const leftShoulder =
    activeSection === "projects"
      ? { rotate: [78, 90, 78] }
      : activeSection === "contact"
        ? { rotate: [128, 136, 128] }
        : activeSection === "skills"
          ? { rotate: [38, 48, 38] }
          : activeSection === "experience"
            ? { rotate: [16, 22, 16] }
            : { rotate: [12, 18, 12] };

  const leftElbow =
    activeSection === "projects"
      ? { rotate: [0, 4, 0] }
      : activeSection === "contact"
        ? { rotate: [-24, 24, -24] }
        : activeSection === "skills"
          ? { rotate: [24, 34, 24] }
          : activeSection === "experience"
            ? { rotate: [-62, -26, -62] }
            : { rotate: [-8, -14, -8] };

  const rightShoulder =
    activeSection === "about"
      ? { rotate: [-128, -136, -128] }
      : activeSection === "education"
        ? { rotate: [-36, -40, -36] }
        : activeSection === "contact"
          ? { rotate: [-64, -72, -64] }
          : activeSection === "skills"
            ? { rotate: [-38, -48, -38] }
            : activeSection === "experience"
              ? { rotate: [-16, -22, -16] }
              : { rotate: [-12, -18, -12] };

  const rightElbow =
    activeSection === "about"
      ? { rotate: [-24, 24, -24] }
      : activeSection === "education"
        ? { rotate: [108, 118, 108] }
        : activeSection === "contact"
          ? { rotate: [42, 50, 42] }
          : activeSection === "skills"
            ? { rotate: [-24, -34, -24] }
            : activeSection === "experience"
              ? { rotate: [26, 62, 26] }
              : { rotate: [8, 14, 8] };

  const headAnim =
    activeSection === "skills"
      ? { rotate: [-6, 6, -6] }
      : activeSection === "education"
        ? { rotate: [6, 10, 6] }
        : activeSection === "projects"
          ? { rotate: [-5, -8, -5] }
          : activeSection === "about"
            ? { rotate: [-3, 3, -3] }
            : { rotate: [-2, 2, -2] };

  const armDuration =
    activeSection === "experience"
      ? 0.55
      : activeSection === "about" || activeSection === "contact"
        ? 0.85
        : 1.6;

  return (
    <motion.svg
      ref={svgRef}
      viewBox="-18 -8 196 174"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      className="h-full w-full overflow-visible drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)]"
    >
      <defs>
        <linearGradient
          id="bot-shell"
          x1="36"
          y1="22"
          x2="124"
          y2="140"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <radialGradient id="bot-visor" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0f1b24" />
          <stop offset="100%" stopColor="#060a0e" />
        </radialGradient>
      </defs>

      {/* Ground Shadow */}
      <ellipse cx="80" cy="147" rx="34" ry="5" fill="#000000" fillOpacity="0.28" />

      {/* Legs */}
      <rect x="57" y="120" width="16" height="18" rx="8" fill="#1c242b" />
      <rect x="87" y="120" width="16" height="18" rx="8" fill="#1c242b" />
      <rect x="53" y="131" width="22" height="10" rx="5" fill="url(#bot-shell)" />
      <rect x="85" y="131" width="22" height="10" rx="5" fill="url(#bot-shell)" />

      {/* Torso (rendered before arms so arms stay cleanly in front) */}
      <rect x="50" y="88" width="60" height="40" rx="20" fill="url(#bot-shell)" />
      <rect x="68" y="99" width="24" height="16" rx="6" fill="#1c242b" />
      <circle cx="80" cy="107" r="3.5" fill="#3ecf8e" />
      <line
        x1="58"
        y1="96"
        x2="64"
        y2="101"
        stroke="#3ecf8e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="102"
        y1="96"
        x2="96"
        y2="101"
        stroke="#3ecf8e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Head + Cursor-Tracking Blinking Eyes */}
      <g transform="translate(80, 88)">
        <motion.g
          style={{ transformOrigin: "0px 0px" }}
          animate={prefersReducedMotion ? undefined : headAnim}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <line
            x1="26"
            y1="-58"
            x2="35"
            y2="-74"
            stroke="#cbd5e1"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="36" cy="-75" r="4.5" fill="#3ecf8e" />

          <rect
            x="-44"
            y="-60"
            width="88"
            height="66"
            rx="33"
            fill="url(#bot-shell)"
          />
          <rect x="-18" y="-60" width="36" height="8" rx="4" fill="#1c242b" />
          <line
            x1="-10"
            y1="-53"
            x2="10"
            y2="-53"
            stroke="#3ecf8e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <rect
            x="-34"
            y="-46"
            width="68"
            height="38"
            rx="18"
            fill="url(#bot-visor)"
          />

          {/* Cursor-Tracking + Blinking Emerald Eyes */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : { x: eyeOffset.x, y: eyeOffset.y }
            }
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <g transform="translate(0, -28)">
              <motion.g
                style={{ transformOrigin: "0px 0px" }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleY: [1, 1, 0.08, 1, 1] }
                }
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  times: [0, 0.45, 0.5, 0.55, 1],
                }}
              >
                <circle
                  cx="-15"
                  cy="0"
                  r="8"
                  stroke="#3ecf8e"
                  strokeWidth="2.8"
                />
                <circle
                  cx={-15 + eyeOffset.x * 0.28}
                  cy={eyeOffset.y * 0.28}
                  r="3.2"
                  fill="#3ecf8e"
                />
                <circle
                  cx="15"
                  cy="0"
                  r="8"
                  stroke="#3ecf8e"
                  strokeWidth="2.8"
                />
                <circle
                  cx={15 + eyeOffset.x * 0.28}
                  cy={eyeOffset.y * 0.28}
                  r="3.2"
                  fill="#3ecf8e"
                />
              </motion.g>
            </g>
          </motion.g>
        </motion.g>
      </g>

      {/* Left Articulated Arm (Pivots cleanly around local 0,0 at shoulder 47,98) */}
      <g transform="translate(47, 98)">
        <motion.g
          style={{ transformOrigin: "0px 0px" }}
          animate={prefersReducedMotion ? undefined : leftShoulder}
          transition={{
            duration: armDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <circle cx="0" cy="0" r="5.5" fill="#1c242b" />
          <rect
            x="-5.5"
            y="1"
            width="11"
            height="14"
            rx="5.5"
            fill="url(#bot-shell)"
          />

          {/* Left Elbow (Pivots cleanly around local 0,0 at 0,15) */}
          <g transform="translate(0, 15)">
            <motion.g
              style={{ transformOrigin: "0px 0px" }}
              animate={prefersReducedMotion ? undefined : leftElbow}
              transition={{
                duration: armDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <circle cx="0" cy="0" r="4.5" fill="#1c242b" />
              <rect
                x="-6"
                y="1"
                width="12"
                height="12"
                rx="5"
                fill="url(#bot-shell)"
              />
              <rect x="-5.5" y="11" width="11" height="2.5" rx="1.2" fill="#1c242b" />
              {/* Palm & LED */}
              <circle cx="0" cy="17" r="6" fill="#1c242b" />
              <circle cx="0" cy="17" r="2.5" fill="#3ecf8e" />
              {/* Articulated Thumb & Fingers */}
              <rect
                x="5"
                y="14"
                width="3"
                height="6"
                rx="1.5"
                transform="rotate(-35 5 14)"
                fill="#e2e8f0"
              />
              <rect x="-4.5" y="21.5" width="2.8" height="6" rx="1.4" fill="#e2e8f0" />
              <rect x="-1.2" y="22" width="2.8" height="6.5" rx="1.4" fill="#e2e8f0" />
              <rect x="2.1" y="21.5" width="2.8" height="5.5" rx="1.4" fill="#e2e8f0" />
            </motion.g>
          </g>
        </motion.g>
      </g>

      {/* Right Articulated Arm (Pivots cleanly around local 0,0 at shoulder 113,98) */}
      <g transform="translate(113, 98)">
        <motion.g
          style={{ transformOrigin: "0px 0px" }}
          animate={prefersReducedMotion ? undefined : rightShoulder}
          transition={{
            duration: armDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <circle cx="0" cy="0" r="5.5" fill="#1c242b" />
          <rect
            x="-5.5"
            y="1"
            width="11"
            height="14"
            rx="5.5"
            fill="url(#bot-shell)"
          />

          {/* Right Elbow (Pivots cleanly around local 0,0 at 0,15) */}
          <g transform="translate(0, 15)">
            <motion.g
              style={{ transformOrigin: "0px 0px" }}
              animate={prefersReducedMotion ? undefined : rightElbow}
              transition={{
                duration: armDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <circle cx="0" cy="0" r="4.5" fill="#1c242b" />
              <rect
                x="-6"
                y="1"
                width="12"
                height="12"
                rx="5"
                fill="url(#bot-shell)"
              />
              <rect x="-5.5" y="11" width="11" height="2.5" rx="1.2" fill="#1c242b" />
              {/* Palm & LED */}
              <circle cx="0" cy="17" r="6" fill="#1c242b" />
              <circle cx="0" cy="17" r="2.5" fill="#3ecf8e" />
              {/* Articulated Thumb & Fingers */}
              <rect
                x="-8"
                y="14"
                width="3"
                height="6"
                rx="1.5"
                transform="rotate(35 -8 14)"
                fill="#e2e8f0"
              />
              <rect x="-4.9" y="21.5" width="2.8" height="5.5" rx="1.4" fill="#e2e8f0" />
              <rect x="-1.4" y="22" width="2.8" height="6.5" rx="1.4" fill="#e2e8f0" />
              <rect x="2.1" y="21.5" width="2.8" height="6" rx="1.4" fill="#e2e8f0" />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </motion.svg>
  );
}
