"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const categoryIcons: Record<SkillCategory, typeof Code2> = {
  PROGRAMMING: Code2,
  FRONTEND: Layout,
  BACKEND: Server,
  DATABASE: Database,
  "AI & DATA": BrainCircuit,
  TOOLS: Wrench,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | SkillCategory>(
    "ALL"
  );
  const reducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === "ALL"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-slate-700/50 bg-[#0d1422] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        data-parallax
        className="atlantis-grid pointer-events-none absolute inset-0 opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Capabilities & Stack"
            title="My Technical Arsenal."
            description="Technologies, frameworks, and analytical methodologies I use to architect full-stack applications, AI workflows, and interactive 3D web experiences."
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "ALL"}
              onClick={() => setSelectedCategory("ALL")}
              className={cn(
                "rounded-full border px-4 py-2 font-mono-tech text-xs tracking-wider transition-all cursor-pointer",
                selectedCategory === "ALL"
                  ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-8px_rgba(34,211,238,0.6)]"
                  : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              )}
            >
              ALL ({SKILLS.length})
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const Icon = categoryIcons[category];
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-tech text-xs tracking-wider transition-all cursor-pointer",
                    isSelected
                      ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-8px_rgba(34,211,238,0.6)]"
                      : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive Skills Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill) => {
            const Icon = categoryIcons[skill.category];
            return (
              <motion.article
                key={skill.name}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 font-mono-tech text-xs font-semibold tracking-wider text-cyan-200 transition-colors group-hover:border-cyan-300/60 group-hover:bg-cyan-400/20">
                      {skill.code}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-slate-400">
                      <Icon className="h-3 w-3 text-cyan-300/80" aria-hidden="true" />
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-100 transition-colors group-hover:text-cyan-200">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-cyan-400/35 via-slate-800 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
