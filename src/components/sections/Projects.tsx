"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-slate-700/50 bg-[#10192b] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        data-parallax
        className="atlantis-aura pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="03 / Selected Engineering Work"
            title="Featured Projects."
            description="Detailed engineering summaries of systems and interactive web applications built across AI retrieval, 3D frontend presentation, and geospatial data analysis."
          />
        </Reveal>

        <div className="mt-14 space-y-10">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <motion.article
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left Column: Core Narrative & Links */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-sky-300">
                          PROJECT {project.index}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-500" />
                        <span className="font-mono-tech text-xs text-slate-300">
                          {project.category}
                        </span>
                        <span className="rounded-full border border-sky-400/35 bg-sky-400/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-sky-200">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-slate-200/90">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.techStack.map((tech, techIdx) => (
                          <motion.span
                            key={tech}
                            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: techIdx * 0.04 }}
                            className="rounded-full border border-slate-600/70 bg-slate-800/75 px-3 py-1 font-mono-tech text-[11px] text-slate-100"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-700/60 pt-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-300 hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.65)]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {project.links.github ? (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-slate-600/80 bg-slate-800/80 px-4 py-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:text-sky-200"
                        >
                          <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : null}

                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-sky-400/45 bg-sky-400/15 px-4 py-2.5 text-xs font-medium text-sky-100 transition-colors hover:border-sky-300/80 hover:bg-sky-400/25"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Right Column: Detailed Project Summary */}
                  <div className="space-y-5 rounded-2xl border border-slate-700/60 bg-slate-900/55 p-5 sm:p-6 lg:col-span-6">
                    <div>
                      <div className="mb-3 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-sky-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Key Capabilities</span>
                      </div>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-200/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-700/60 pt-4">
                      <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-sky-300">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>My Contributions</span>
                      </div>
                      <ul className="space-y-1.5">
                        {project.contributions.map((item) => (
                          <li
                            key={item}
                            className="text-xs leading-relaxed text-slate-300"
                          >
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-slate-700/60 pt-4">
                      <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-sky-300">
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Architecture Summary</span>
                      </div>
                      <ul className="space-y-1.5">
                        {project.architectureNotes.map((note) => (
                          <li
                            key={note}
                            className="text-xs leading-relaxed text-slate-300/90"
                          >
                            • {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
