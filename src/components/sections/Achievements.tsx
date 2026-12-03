"use client";

import { motion } from "motion/react";
import { Trophy, Users, Cpu } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Achievements() {
  const { achievement } = PORTFOLIO;
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden border-t border-slate-700/50 bg-[#111a2d] py-24 sm:py-28"
    >
      {/* Subtle cinematic spotlight */}
      <div
        aria-hidden="true"
        data-parallax
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-sky-400/20 via-sky-500/8 to-transparent blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <motion.div
            whileHover={reducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.35 }}
            className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl border border-sky-400/40 p-8 sm:p-12 lg:p-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Spotlight Typography */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/45 bg-sky-400/15 px-4 py-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
                  <Trophy className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  <span>Major Achievement</span>
                </div>

                <p className="mt-6 font-mono-tech text-sm uppercase tracking-[0.26em] text-slate-200">
                  {achievement.event}
                </p>

                <h2
                  id="achievements-heading"
                  className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
                >
                  {achievement.title}
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100/90 sm:text-lg">
                  {achievement.contribution}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-600/80 bg-slate-800/80 px-4 py-2.5">
                    <Users className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <span className="font-mono-tech text-xs text-slate-200">
                      Team:{" "}
                      <strong className="font-semibold text-sky-300">
                        {achievement.team}
                      </strong>
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-600/80 bg-slate-800/80 px-4 py-2.5">
                    <Cpu className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <span className="font-mono-tech text-xs text-slate-200">
                      Portal Design &amp; Database Architecture
                    </span>
                  </div>
                </div>

                <p className="mt-5 font-mono-tech text-[11px] text-slate-300/80">
                  {achievement.scopeNote}
                </p>
              </div>

              {/* Right Metallic Award Emblem */}
              <div className="flex items-center justify-center lg:col-span-4">
                <div className="relative flex h-60 w-60 items-center justify-center rounded-full border border-sky-400/35 bg-gradient-to-br from-slate-800 via-[#112038] to-slate-900 shadow-[0_0_65px_-14px_rgba(56,189,248,0.5)]">
                  <motion.div
                    animate={reducedMotion ? undefined : { rotate: 360 }}
                    transition={
                      reducedMotion
                        ? undefined
                        : { duration: 28, repeat: Infinity, ease: "linear" }
                    }
                    className="absolute inset-3 rounded-full border border-dashed border-sky-300/40"
                  />
                  <div className="absolute inset-7 rounded-full border border-slate-600/80 bg-slate-900/85" />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <Trophy
                      className="h-10 w-10 text-sky-300 drop-shadow-[0_0_14px_rgba(56,189,248,0.8)]"
                      aria-hidden="true"
                    />
                    <span className="mt-3 font-display text-2xl font-bold tracking-wider text-white">
                      SIH 2026
                    </span>
                    <span className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-sky-300">
                      RIT-ATLANTIS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
