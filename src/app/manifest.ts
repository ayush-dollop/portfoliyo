import type { MetadataRoute } from "next";
import { resumeData } from "@/data/resume";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${resumeData.personal.name} — ${resumeData.personal.role}`,
    short_name: resumeData.personal.name,
    description: resumeData.personal.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#090a0c",
    theme_color: "#3ecf8e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
