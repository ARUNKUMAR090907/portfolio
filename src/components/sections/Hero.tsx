"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO } from "@/data/portfolio";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { LinkButton } from "@/components/ui/Button";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  { ssr: false }
);

export function Hero() {
  const { dpr, particleCount, tier, webglSupported } = useDeviceCapability();
  const reducedMotion = useReducedMotion();

  const handleExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0d1422] pt-24 pb-16"
    >
      {/* Background atmospheric layers */}
      <div aria-hidden="true" className="atlantis-grid absolute inset-0 opacity-75" />
      <div aria-hidden="true" className="atlantis-aura absolute inset-0" />

      {/* 3D Interactive Canvas or HTML/CSS Fallback */}
      {webglSupported ? (
        <HeroScene
          dpr={dpr}
          particleCount={particleCount}
          tier={tier}
          reducedMotion={reducedMotion}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute right-[8%] top-[20%] h-80 w-80 rounded-full border border-sky-400/25 bg-radial from-sky-400/20 via-sky-500/8 to-transparent blur-xl" />
          <div className="absolute right-[14%] top-[28%] h-56 w-56 rotate-45 rounded-3xl border border-sky-300/30" />
        </div>
      )}

      {/* Readability gradient vignette on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#0d1422]/92 via-[#0d1422]/68 to-transparent lg:w-3/4"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status & Location */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-cyan-200">
                {PORTFOLIO.identity.status}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 py-1.5 font-mono-tech text-[11px] text-slate-300 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>{PORTFOLIO.identity.location}</span>
            </div>
          </motion.div>

          {/* Identity Name */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-300/90">
              {PORTFOLIO.brand.codename} — {PORTFOLIO.brand.subtitle}
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {PORTFOLIO.identity.name.toUpperCase()}
            </h1>
            <p className="mt-3 font-mono-tech text-xs tracking-wide text-slate-300 sm:text-sm">
              {PORTFOLIO.identity.role}
            </p>
          </motion.div>

          {/* Headline & Supporting Copy */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <h2 className="font-display text-2xl font-medium leading-snug text-slate-100 sm:text-3xl">
              {PORTFOLIO.identity.headline}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {PORTFOLIO.identity.subheadline}
            </p>
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <LinkButton
                href="#projects"
                onClick={handleExplore}
                variant="primary"
                className="px-6 py-3 text-sm"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </MagneticButton>

            <MagneticButton>
              <LinkButton
                href="/Arunkumar_M_Resume.pdf"
                download="Arunkumar_M_Resume.pdf"
                variant="secondary"
                className="px-6 py-3 text-sm"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </LinkButton>
            </MagneticButton>
          </motion.div>

          {/* Immediate Achievement Spotlight Pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-cyan-400/25 bg-[#0b1322]/80 px-4 py-3 backdrop-blur-md"
          >
            <span className="rounded-md bg-cyan-400/15 px-2.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-cyan-300">
              SIH 2026
            </span>
            <span className="text-xs font-medium text-slate-200 sm:text-sm">
              Internal Hackathon Winner — Team{" "}
              <span className="font-mono-tech text-cyan-300">RIT-ATLANTIS</span>
            </span>
            <a
              href="#achievements"
              className="font-mono-tech text-[11px] text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
            >
              Details
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="pointer-events-auto inline-flex flex-col items-center gap-2 text-slate-400 transition-colors hover:text-cyan-300"
        >
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em]">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
