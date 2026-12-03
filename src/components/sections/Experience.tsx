"use client";

import { motion } from "motion/react";
import { Building2, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-slate-700/50 bg-[#0d1422] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Institutional & Industry"
            title="Professional Experience."
            description="Structured technical execution and institutional support within government-associated innovation initiatives."
          />
        </Reveal>

        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Animated timeline rail */}
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-sky-400 via-sky-400/40 to-transparent"
          />

          {PORTFOLIO.experience.map((item, idx) => (
            <Reveal key={idx} delay={0.1}>
              <motion.article
                whileHover={reducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.3 }}
                className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-10 flex h-4 w-4 items-center justify-center rounded-full border border-sky-300 bg-[#0d1422] shadow-[0_0_16px_#38bdf8] sm:-left-[49px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                </span>

                <div className="flex flex-col justify-between gap-4 border-b border-slate-700/60 pb-6 md:flex-row md:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-sky-200">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.department}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                      {item.position}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-sky-200/95">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 font-mono-tech text-xs text-slate-200 md:items-end">
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-800/80 px-3.5 py-1.5">
                      <Calendar className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      <span>{item.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-sky-300/85" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-1 md:grid-cols-3">
                  {item.highlights.map((highlight, hIdx) => (
                    <motion.li
                      key={highlight}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.1 + hIdx * 0.08 }}
                      className="flex items-start gap-2.5 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
