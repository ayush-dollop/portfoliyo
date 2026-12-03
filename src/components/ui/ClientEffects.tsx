"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CustomCursor = dynamic(
  () => import("@/components/ui/CustomCursor").then((m) => m.CustomCursor),
  { ssr: false }
);

const CommandPalette = dynamic(
  () => import("@/components/ui/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

const DossierTerminal = dynamic(
  () =>
    import("@/components/ui/DossierTerminal").then((m) => m.DossierTerminal),
  { ssr: false }
);

const RobotAssistant = dynamic(
  () =>
    import("@/components/robot/RobotAssistant").then((m) => m.RobotAssistant),
  { ssr: false }
);

export function ClientEffects() {
  const [effectsReady, setEffectsReady] = useState(false);

  useEffect(() => {
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setEffectsReady(true);
    };

    // Activate immediately on first user interaction so real visitors never wait
    window.addEventListener("pointerdown", activate, { passive: true, once: true });
    window.addEventListener("keydown", activate, { passive: true, once: true });
    window.addEventListener("scroll", activate, { passive: true, once: true });
    window.addEventListener("open-command-palette", activate, { once: true });
    window.addEventListener("open-dossier-terminal", activate, { once: true });

    // Otherwise mount gracefully after initial paint & browser idle
    let idleHandle: number | null = null;
    let timerHandle: number | null = null;

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(
        () => {
          timerHandle = window.setTimeout(activate, 1200);
        },
        { timeout: 2200 }
      );
    } else {
      timerHandle = window.setTimeout(activate, 1600);
    }

    return () => {
      window.removeEventListener("pointerdown", activate);
      window.removeEventListener("keydown", activate);
      window.removeEventListener("scroll", activate);
      if (
        idleHandle !== null &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        window.clearTimeout(timerHandle);
      }
    };
  }, []);

  if (!effectsReady) return null;

  return (
    <>
      <CustomCursor />
      <CommandPalette />
      <DossierTerminal />
      <RobotAssistant />
    </>
  );
}
