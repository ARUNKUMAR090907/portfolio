"use client";

import { motion } from "motion/react";
import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Education() {
  const { education } = PORTFOLIO;
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-slate-700/50 bg-[#0d1422] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Academic Foundation"
            title="Education."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div
            whileHover={reducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.3 }}
            className="glass-panel glass-panel-hover mt-12 rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-6 border-b border-slate-700/60 pb-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-400/15 text-sky-300">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-sky-200/95">
                    {education.degree}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-sky-300/85" aria-hidden="true" />
                    <span>{education.location}</span>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-600/70 bg-slate-800/75 px-5 py-3 text-left md:text-right">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-300">
                  Expected Graduation
                </span>
                <p className="mt-1 font-display text-2xl font-bold text-sky-300">
                  {education.expectedGraduation}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-200">
                <BookOpen className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {education.coursework.map((course, idx) => (
                  <motion.span
                    key={course}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    className="rounded-full border border-slate-600/70 bg-slate-800/70 px-4 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/50"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
