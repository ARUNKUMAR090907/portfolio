"use client";

import { Cpu, Compass, Layers } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-slate-700/50 bg-[#10192b] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="01 / Identity & Engineering Philosophy"
                title={PORTFOLIO.about.title}
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {PORTFOLIO.about.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.06 * (idx + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Professional Interests */}
            <Reveal delay={0.22}>
              <div className="mt-10">
                <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300/90">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Core Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {PORTFOLIO.about.interests.map((interest, idx) => (
                    <motion.span
                      key={interest}
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                      className="rounded-full border border-slate-600/60 bg-slate-800/65 px-3.5 py-1.5 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:text-sky-200"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Metadata & Timeline Column */}
          <div className="space-y-6 lg:col-span-5">
            {/* Technical Identity Blueprint Card */}
            <Reveal delay={0.12}>
              <div className="glass-panel relative overflow-hidden rounded-2xl p-6">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-200">
                      Engineering Profile
                    </span>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-cyan-300">
                    RIT • 2029
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Degree
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-100">
                      B.Tech AI & Data Science
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Institution
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-100">
                      Rajalakshmi Institute of Technology
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Location
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-100">
                      {PORTFOLIO.identity.location}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Expected Graduation
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-cyan-300">
                      {PORTFOLIO.education.expectedGraduation}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            {/* Personal Development Timeline */}
            <Reveal delay={0.18}>
              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-5 flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-200">
                    Development Timeline
                  </span>
                </div>

                <ol className="relative space-y-6 border-l border-slate-800 pl-5">
                  {PORTFOLIO.about.timeline.map((item, idx) => (
                    <li key={idx} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-cyan-300 bg-[#06080c] shadow-[0_0_10px_#22d3ee]"
                      />
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-300/90">
                        {item.period}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-400">
                        {item.subtitle}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300/85">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
