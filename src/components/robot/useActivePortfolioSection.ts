"use client";

import { useEffect, useState } from "react";
import type { PortfolioSectionId } from "@/components/robot/robotAnimationController";

const TRACKED_SECTIONS: PortfolioSectionId[] = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "contact",
];

export function useActivePortfolioSection(): PortfolioSectionId {
  const [activeSection, setActiveSection] =
    useState<PortfolioSectionId>("hero");

  useEffect(() => {
    const ratios = new Map<PortfolioSectionId, number>();

    const pickDominantSection = () => {
      let bestSection: PortfolioSectionId | null = null;
      let bestRatio = 0;

      for (const id of TRACKED_SECTIONS) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestSection = id;
        }
      }

      if (bestSection) {
        setActiveSection((prev) => (prev === bestSection ? prev : bestSection));
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as PortfolioSectionId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        pickDominantSection();
      },
      {
        threshold: [0, 0.12, 0.25, 0.45, 0.65, 0.85],
        rootMargin: "-10% 0px -15% 0px",
      }
    );

    const observedElements: HTMLElement[] = [];
    const bindSections = () => {
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && !observedElements.includes(el)) {
          observer.observe(el);
          observedElements.push(el);
        }
      }
    };

    bindSections();

    // Re-check briefly in case dynamic/lazy sections mount after initial paint
    const mutationObserver = new MutationObserver(() => {
      bindSections();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return activeSection;
}
