"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = PORTFOLIO.navItems.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -50% 0px",
          threshold: 0.01,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border border-slate-600/50 bg-[#10192b]/88 shadow-[0_14px_40px_-15px_rgba(2,6,23,0.75)] backdrop-blur-xl"
            : "border border-slate-700/50 bg-[#10192b]/70 backdrop-blur-md"
        )}
      >
        {/* Brand */}
        <Link
          href="/#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-3 rounded-full py-1 pr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-400/50 bg-sky-400/15 font-display text-xs font-bold tracking-wider text-sky-200 transition-colors group-hover:border-sky-300/80 group-hover:bg-sky-400/25">
            {PORTFOLIO.brand.logo}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-wide text-slate-50">
              {PORTFOLIO.identity.name}
            </span>
            <span className="mt-0.5 font-mono-tech text-[10px] tracking-[0.18em] text-sky-300/85">
              {PORTFOLIO.brand.codename}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO.navItems.map((item) => {
            const isActive = isHome && activeId === item.id;
            const href = isHome ? item.href : `/${item.href}`;

            return (
              <Link
                key={item.id}
                href={href}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }
                }}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors",
                  isActive
                    ? "text-cyan-200"
                    : "text-slate-300/80 hover:text-slate-100"
                )}
              >
                {isActive && !reducedMotion ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-cyan-400/35 bg-cyan-400/12"
                  />
                ) : isActive ? (
                  <span className="absolute inset-0 -z-10 rounded-full border border-cyan-400/35 bg-cyan-400/12" />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 py-1"
            title={PORTFOLIO.identity.status}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono-tech text-[11px] text-slate-300">
              Available
            </span>
          </div>

          <a
            href="/Arunkumar_M_Resume.pdf"
            download="Arunkumar_M_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/12 px-3.5 py-1.5 text-xs font-medium text-cyan-200 transition-all hover:border-cyan-300/80 hover:bg-cyan-400/20 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/60 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-700/60 bg-[#080d16]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {PORTFOLIO.navItems.map((item) => {
                const isActive = isHome && activeId === item.id;
                const href = isHome ? item.href : `/${item.href}`;
                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={(e) => {
                      if (isHome) {
                        e.preventDefault();
                        handleNavClick(item.id);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "border border-cyan-400/30 bg-cyan-400/12 text-cyan-200"
                        : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-slate-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span>Open to opportunities</span>
              </div>
              <a
                href="/Arunkumar_M_Resume.pdf"
                download="Arunkumar_M_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs font-medium text-cyan-200"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
