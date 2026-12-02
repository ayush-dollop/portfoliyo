"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { resumeData, type SkillItem } from "@/data/resume";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { playUiSound } from "@/lib/sound";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeSkill, setActiveSkill] = useState<SkillItem>(
    resumeData.skillCategories[0].items[0]
  );

  const visibleCategories =
    selectedCategory === "all"
      ? resumeData.skillCategories
      : resumeData.skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-b border-border scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Interactive capability"
          accentWord="matrix."
          description="Select any skill node to inspect where it is applied across projects and training."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                playUiSound("tick");
                setSelectedCategory("all");
              }}
              className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "text-accent-foreground"
                  : "border border-border bg-bg-elevated text-text-muted hover:text-text"
              }`}
            >
              {selectedCategory === "all" ? (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              ) : null}
              <span className="relative z-10">All Categories</span>
            </button>

            {resumeData.skillCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    playUiSound("tick");
                    setSelectedCategory(cat.id);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-accent-foreground"
                      : "border border-border bg-bg-elevated text-text-muted hover:text-text"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  ) : null}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Live Skill Inspector Bar */}
        <Reveal delay={0.05} className="mb-8">
          <div className="rounded-2xl border border-border-strong bg-bg-elevated p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Selected Skill Focus</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                    <h3 className="text-xl font-semibold text-text">
                      {activeSkill.name}
                    </h3>
                    <p className="text-sm text-text-muted">{activeSkill.note}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 md:justify-end">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-subtle mr-1">
                    Applied in:
                  </span>
                  {activeSkill.usedIn.map((ctx) => (
                    <span
                      key={ctx}
                      className="rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-text"
                    >
                      {ctx}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Category Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.04}>
              <SpotlightCard className="h-full rounded-2xl border border-border bg-bg-elevated/70 p-6 transition-colors hover:border-border-strong">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-accent">
                        {category.index}
                      </span>
                      <span className="font-mono text-[11px] text-text-subtle">
                        {category.items.length}{" "}
                        {category.items.length === 1 ? "skill" : "skills"}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-text">
                      {category.label}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((skill) => {
                      const isActive = activeSkill.name === skill.name;
                      return (
                        <motion.button
                          key={skill.name}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => {
                            playUiSound("tick");
                            setActiveSkill(skill);
                          }}
                          onMouseEnter={() => setActiveSkill(skill)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive
                              ? "border-accent bg-accent-soft text-accent shadow-sm"
                              : "border-border bg-bg text-text hover:border-border-strong"
                          }`}
                        >
                          {skill.name}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
