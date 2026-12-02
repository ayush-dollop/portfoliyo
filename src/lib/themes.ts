export type ThemeId = "carbon" | "paper" | "cobalt" | "amber";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  shortName: string;
  mode: "Dark" | "Light";
  description: string;
  /** Color proportions for interactive swatch preview: [bg, surface, accent, text] */
  colors: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
  };
}

export const THEMES: ThemeOption[] = [
  {
    id: "carbon",
    name: "Carbon Emerald",
    shortName: "Carbon",
    mode: "Dark",
    description: "Deep obsidian with signal emerald",
    colors: {
      bg: "#090a0c",
      surface: "#111317",
      accent: "#3ecf8e",
      text: "#f4f2ed",
    },
  },
  {
    id: "paper",
    name: "Archival Paper",
    shortName: "Paper",
    mode: "Light",
    description: "Warm alabaster with forest ink",
    colors: {
      bg: "#f6f4ef",
      surface: "#ffffff",
      accent: "#0f8a58",
      text: "#111317",
    },
  },
  {
    id: "cobalt",
    name: "Midnight Cobalt",
    shortName: "Cobalt",
    mode: "Dark",
    description: "Deep navy slate with electric blue",
    colors: {
      bg: "#080d17",
      surface: "#0f1726",
      accent: "#60a5fa",
      text: "#f1f5f9",
    },
  },
  {
    id: "amber",
    name: "Obsidian Amber",
    shortName: "Amber",
    mode: "Dark",
    description: "Warm charcoal with burnished gold",
    colors: {
      bg: "#0d0b09",
      surface: "#171310",
      accent: "#f59e0b",
      text: "#faf6ef",
    },
  },
];

export const DEFAULT_THEME: ThemeId = "carbon";

export function normalizeThemeId(raw: string | null | undefined): ThemeId {
  if (raw === "light" || raw === "paper") return "paper";
  if (raw === "cobalt") return "cobalt";
  if (raw === "amber") return "amber";
  return "carbon";
}
