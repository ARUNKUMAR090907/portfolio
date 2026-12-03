"use client";

import { motion } from "motion/react";
import { Award, ShieldCheck } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Certifications() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative border-t border-slate-700/50 bg-[#10192b] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="06 / Verified Credentials"
            title="Certifications."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PORTFOLIO.certifications.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.1}>
              <motion.article
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="glass-panel glass-panel-hover flex items-start justify-between gap-4 rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-400/15 text-sky-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-sky-300">
                      {cert.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-200/85">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-sky-400/80"
                  aria-hidden="true"
                />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
