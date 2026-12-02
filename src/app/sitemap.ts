import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ayush-maali-portfolio.vercel.app",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://ayush-maali-portfolio.vercel.app/resume",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
