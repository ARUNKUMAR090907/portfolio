"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PORTFOLIO } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const emptySubscribe = () => () => {};

export function Footer() {
  const reducedMotion = useReducedMotion();
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative border-t border-slate-700/60 bg-[#0a101d]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-400/45 bg-sky-400/15 font-display text-[11px] font-bold tracking-wider text-sky-200">
                {PORTFOLIO.brand.logo}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-slate-100">
                {PORTFOLIO.identity.name}
              </span>
              <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-sky-200">
                {PORTFOLIO.brand.codename}
              </span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300/80">
              {PORTFOLIO.identity.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            {PORTFOLIO.navItems.map((item) => (
              <Link
                key={item.id}
                href={`/${item.href}`}
                className="transition-colors hover:text-cyan-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live portfolio link"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/70 pt-6 font-mono-tech text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PORTFOLIO.identity.name}. Crafted in{" "}
            {PORTFOLIO.identity.location}.
          </p>
          <p className="text-slate-500">
            {PORTFOLIO.brand.codename} — {PORTFOLIO.brand.subtitle}
          </p>
        </div>
      </div>
    </footer>
  );
}
