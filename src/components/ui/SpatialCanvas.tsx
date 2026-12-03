"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export type SpatialShape = "icosahedron" | "torus" | "cube";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface SpatialCanvasProps {
  shape?: SpatialShape;
  interactive?: boolean;
  autoSpin?: boolean;
  showParticles?: boolean;
  opacity?: number;
  scale?: number;
  className?: string;
}

function buildIcosahedron(): { vertices: Point3D[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (d < 1.15) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

function buildCubeLattice(): { vertices: Point3D[]; edges: [number, number][] } {
  const vertices: Point3D[] = [];
  const coords = [-0.72, 0, 0.72];
  for (const x of coords) {
    for (const y of coords) {
      for (const z of coords) {
        vertices.push({ x, y, z });
      }
    }
  }
  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (Math.abs(d - 0.72) < 0.05) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

function buildTorusKnot(): { vertices: Point3D[]; edges: [number, number][] } {
  const vertices: Point3D[] = [];
  const edges: [number, number][] = [];
  const steps = 64;
  const p = 2;
  const q = 3;

  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = 0.56 + 0.24 * Math.cos(q * t);
    const x = r * Math.cos(p * t);
    const y = r * Math.sin(p * t);
    const z = 0.28 * Math.sin(q * t);
    vertices.push({ x, y, z });
    edges.push([i, (i + 1) % steps]);
    if (i % 2 === 0) {
      edges.push([i, (i + 16) % steps]);
    }
  }
  return { vertices, edges };
}

function getGeometry(shape: SpatialShape) {
  if (shape === "cube") return buildCubeLattice();
  if (shape === "torus") return buildTorusKnot();
  return buildIcosahedron();
}

export function SpatialCanvas({
  shape = "icosahedron",
  interactive = true,
  autoSpin = true,
  showParticles = true,
  opacity = 1,
  scale = 1,
  className = "",
}: SpatialCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { vertices, edges } = getGeometry(shape);

    // Deterministic ambient depth particles
    const particles: Point3D[] = Array.from({ length: 34 }, (_, idx) => {
      const angle = idx * 2.39996;
      const radius = 0.9 + ((idx * 17) % 10) * 0.08;
      const y = (((idx * 31) % 20) - 10) * 0.12;
      return {
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
      };
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting ?? true;
        if (nextVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          rafId = requestAnimationFrame(renderFrame);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(canvas);

    let accentColor = "#3ecf8e";
    let mutedColor = "#9ba1a6";

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      accentColor = styles.getPropertyValue("--accent").trim() || "#3ecf8e";
      mutedColor =
        styles.getPropertyValue("--text-muted").trim() || "#9ba1a6";
    };
    syncThemeColors();

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let rotX = 0.42;
    let rotY = 0.65;
    let targetVelX = 0;
    let targetVelY = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        rotY += dx * 0.009;
        rotX += dy * 0.009;
        targetVelY = dx * 0.0014;
        targetVelX = dy * 0.0014;
      } else {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          targetVelY = nx * 0.006;
          targetVelX = ny * 0.004;
        }
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    if (interactive) {
      canvas.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp);
    }

    const project = (pt: Point3D, rx: number, ry: number): ProjectedPoint => {
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const fov = 3.2;
      const depth = fov / (fov + z2 + 1.4);
      const baseRadius = Math.min(width, height) * 0.34 * scale;

      return {
        x: width / 2 + x1 * baseRadius * depth * 1.45,
        y: height / 2 + y2 * baseRadius * depth * 1.45,
        z: z2,
        scale: depth,
      };
    };

    const renderFrame = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      if (width === 0 || height === 0) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      if (!prefersReducedMotion && !isDragging) {
        if (autoSpin) {
          rotY += 0.0045 + targetVelY;
          rotX += 0.002 + targetVelX;
        } else {
          rotY += targetVelY;
          rotX += targetVelX;
        }
        targetVelX *= 0.94;
        targetVelY *= 0.94;
      }

      ctx.save();
      ctx.globalAlpha = opacity;

      // Ambient particles
      if (showParticles) {
        for (const p of particles) {
          const proj = project(p, rotX * 0.65, rotY * 0.65);
          const alpha = Math.max(0.1, Math.min(0.65, proj.scale * 0.5));
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, Math.max(1, proj.scale * 1.7), 0, Math.PI * 2);
          ctx.fillStyle = mutedColor;
          ctx.globalAlpha = opacity * alpha;
          ctx.fill();
        }
      }

      const projected = vertices.map((v) => project(v, rotX, rotY));

      // Draw depth-weighted edges
      ctx.lineCap = "round";
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) / 2;
        const depthAlpha = Math.max(0.14, Math.min(0.88, 0.56 - avgZ * 0.28));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = opacity * depthAlpha;
        ctx.lineWidth = Math.max(0.75, ((a.scale + b.scale) / 2) * 1.45);
        ctx.stroke();
      }

      // Draw glowing vertex nodes
      for (const pt of projected) {
        const nodeAlpha = Math.max(0.25, Math.min(0.95, 0.7 - pt.z * 0.3));
        const r = Math.max(1.4, pt.scale * 2.8);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.globalAlpha = opacity * nodeAlpha;
        ctx.fill();
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      if (interactive) {
        canvas.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [autoSpin, interactive, opacity, prefersReducedMotion, scale, shape, showParticles]);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full ${interactive ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
    />
  );
}
