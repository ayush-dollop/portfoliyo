"use client";

import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  RobotAnimationController,
  type PortfolioSectionId,
} from "@/components/robot/robotAnimationController";

const MODEL_PATH = "/models/emerald-robot.glb";

interface RobotModelProps {
  activeSection: PortfolioSectionId;
  reducedMotion: boolean;
}

function SoftGroundShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
      grad.addColorStop(0, "rgba(4, 24, 16, 0.42)");
      grad.addColorStop(0.55, "rgba(4, 24, 16, 0.16)");
      grad.addColorStop(1, "rgba(4, 24, 16, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.86, 0]}>
      <planeGeometry args={[1.55, 1.55]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

function RobotModel({ activeSection, reducedMotion }: RobotModelProps) {
  const { scene, animations } = useGLTF(MODEL_PATH);
  const { gl } = useThree();
  const controllerRef = useRef<RobotAnimationController | null>(null);
  const rigRef = useRef<THREE.Group>(null);
  const pointerNormRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      const rect = gl.domElement.getBoundingClientRect();
      const centerX = rect.width > 0 ? rect.left + rect.width / 2 : window.innerWidth - 100;
      const centerY = rect.height > 0 ? rect.top + rect.height / 2 : window.innerHeight - 100;

      // Normalize cursor direction relative to robot's actual position on screen
      const scaleX = Math.max(window.innerWidth * 0.35, 220);
      const scaleY = Math.max(window.innerHeight * 0.35, 220);
      pointerNormRef.current.x = THREE.MathUtils.clamp((e.clientX - centerX) / scaleX, -1, 1);
      pointerNormRef.current.y = THREE.MathUtils.clamp(-((e.clientY - centerY) / scaleY), -1, 1);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [gl]);

  useEffect(() => {
    const controller = new RobotAnimationController(scene, animations);
    controllerRef.current = controller;

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, [scene, animations]);

  useEffect(() => {
    controllerRef.current?.transitionToSection(activeSection, 0.35);
  }, [activeSection, scene, animations]);

  useFrame((_, delta) => {
    controllerRef.current?.update(delta, reducedMotion);

    if (reducedMotion) return;

    controllerRef.current?.updateEyeLook(
      pointerNormRef.current.x,
      pointerNormRef.current.y
    );

    if (rigRef.current) {
      const targetYaw = THREE.MathUtils.clamp(pointerNormRef.current.x * 0.34, -0.38, 0.38);
      const targetPitch = THREE.MathUtils.clamp(-pointerNormRef.current.y * 0.14, -0.16, 0.16);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetYaw, 0.1);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetPitch, 0.1);
    }
  });

  return (
    <group ref={rigRef} position={[0, -0.78, 0]}>
      <primitive object={scene} />
    </group>
  );
}

interface RobotSceneProps {
  activeSection: PortfolioSectionId;
  reducedMotion: boolean;
  onPersistentContextLoss?: () => void;
}

export function RobotScene({
  activeSection,
  reducedMotion,
  onPersistentContextLoss,
}: RobotSceneProps) {
  const lossTimerRef = useRef<number | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (lossTimerRef.current !== null) {
        window.clearTimeout(lossTimerRef.current);
      }
      cleanupRef.current?.();
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0.16, 0.24, 2.8], fov: 36, near: 0.1, far: 30 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "default",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;

        const handleLost = (e: Event) => {
          e.preventDefault();
          if (lossTimerRef.current !== null) {
            window.clearTimeout(lossTimerRef.current);
          }
          // Only fall back to animated SVG if browser fails to restore WebGL after 2.2s
          lossTimerRef.current = window.setTimeout(() => {
            onPersistentContextLoss?.();
          }, 2200);
        };

        const handleRestored = () => {
          if (lossTimerRef.current !== null) {
            window.clearTimeout(lossTimerRef.current);
            lossTimerRef.current = null;
          }
        };

        canvas.addEventListener("webglcontextlost", handleLost, false);
        canvas.addEventListener("webglcontextrestored", handleRestored, false);

        cleanupRef.current = () => {
          canvas.removeEventListener("webglcontextlost", handleLost);
          canvas.removeEventListener("webglcontextrestored", handleRestored);
        };
      }}
      style={{ background: "transparent" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.92} />
      <hemisphereLight args={["#ffffff", "#0b1a14", 1.12]} />
      <directionalLight position={[2.8, 4.2, 4]} intensity={1.75} />
      <directionalLight position={[-3, 2, -2]} intensity={0.75} color="#b8f3d8" />
      <pointLight position={[0, 0.5, 2.2]} intensity={0.7} color="#3ecf8e" />

      <Suspense fallback={null}>
        <RobotModel
          activeSection={activeSection}
          reducedMotion={reducedMotion}
        />
        <SoftGroundShadow />
      </Suspense>
    </Canvas>
  );
}
