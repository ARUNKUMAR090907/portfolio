"use client";

import { motion } from "motion/react";
import { ExternalLink, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PORTFOLIO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Contact() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-slate-700/50 bg-[#0d1422] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        data-parallax
        className="atlantis-aura pointer-events-none absolute inset-0 opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="07 / Connect"
            title="Let's Build Something Meaningful."
            description="Open to software development, frontend engineering, and AI/data science opportunities, collaborations, and meaningful technical conversations."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-sky-300">
                  Direct Channels
                </span>

                <div className="mt-6 space-y-4">
                  <motion.a
                    whileHover={reducedMotion ? undefined : { x: 4 }}
                    transition={{ duration: 0.2 }}
                    href={PORTFOLIO.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/65 p-4 transition-colors hover:border-sky-400/55"
                  >
                    <div className="flex items-center gap-3.5">
                      <LinkedinIcon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-white">LinkedIn</p>
                        <p className="font-mono-tech text-xs text-slate-300">
                          arunkumar-m-505418383
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </motion.a>

                  <motion.a
                    whileHover={reducedMotion ? undefined : { x: 4 }}
                    transition={{ duration: 0.2 }}
                    href={PORTFOLIO.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/65 p-4 transition-colors hover:border-sky-400/55"
                  >
                    <div className="flex items-center gap-3.5">
                      <GithubIcon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-white">GitHub</p>
                        <p className="font-mono-tech text-xs text-slate-300">
                          @ARUNKUMAR090907
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </motion.a>

                  <div className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/65 p-4">
                    <div className="flex items-center gap-3.5">
                      <Mail className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-white">
                          Email{" "}
                          {PORTFOLIO.links.emailIsPlaceholder ? (
                            <span className="ml-1 font-mono-tech text-[10px] text-slate-400">
                              (placeholder)
                            </span>
                          ) : null}
                        </p>
                        <p className="font-mono-tech text-xs text-slate-300">
                          {PORTFOLIO.links.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/65 p-4">
                    <div className="flex items-center gap-3.5">
                      <Phone className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-white">Phone</p>
                        <p className="font-mono-tech text-xs text-slate-300">
                          {PORTFOLIO.links.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 font-mono-tech text-xs text-slate-300">
                    <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <span>{PORTFOLIO.identity.location}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.14}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
