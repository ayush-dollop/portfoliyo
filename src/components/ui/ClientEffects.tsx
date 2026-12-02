"use client";

import dynamic from "next/dynamic";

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
  return (
    <>
      <div
        aria-hidden="true"
        className="bg-noise-overlay pointer-events-none fixed inset-0 z-[75] opacity-[0.025]"
      />
      <CustomCursor />
      <CommandPalette />
      <DossierTerminal />
      <RobotAssistant />
    </>
  );
}
