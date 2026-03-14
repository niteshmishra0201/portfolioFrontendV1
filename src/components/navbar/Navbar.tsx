"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import Lenis from "@studio-freight/lenis";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "story", label: "Developer Story" },
  { id: "stack", label: "Tech Stack" },
  { id: "projects", label: "Projects" },
  { id: "architecture", label: "Architecture" },
  { id: "ai", label: "AI Innovation" },
  { id: "dsa", label: "DSA" },
  { id: "leadership", label: "Leadership" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" }
] as const;

type SectionId = (typeof sections)[number]["id"];

export const Navbar = () => {
  const [activeId, setActiveId] = useState<SectionId>("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (!visibleEntries.length) return;

        const mostVisible = visibleEntries.reduce((max, entry) =>
          entry.intersectionRatio > max.intersectionRatio ? entry : max
        );

        const id = mostVisible.target.id as SectionId;
        setActiveId(id);
      },
      {
        // Account for fixed navbar and focus on vertical center of viewport
        root: null,
        rootMargin: "-64px 0px -40% 0px",
        threshold: [0.2, 0.4, 0.6, 0.8]
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = useCallback((targetId: SectionId) => {
    setIsMobileOpen(false);
    setActiveId(targetId);
    const element = document.getElementById(targetId);
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = lenisRef.current;
    if (!prefersReducedMotion && lenis) {
      lenis.scrollTo(element, { offset: -80 });
    } else {
      element.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-xl transition-all ${
        isScrolled ? "h-14" : "h-16"
      }`}
    >
      <nav className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan text-xs font-semibold text-slate-950 shadow-neon-purple">
            NM
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium text-slate-100">Nitesh Mishra</span>
            <span className="text-[11px] text-slate-400">
              Full Stack Developer &amp; AI Builder
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          {sections.map((section) => (
            <NavLink
              key={section.id}
              label={section.label}
              active={activeId === section.id}
              onClick={() => handleScrollTo(section.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/80 text-slate-200 hover:border-accent-cyan/60 hover:text-accent-cyan md:hidden"
          aria-label="Toggle navigation"
          onClick={() => setIsMobileOpen((prev) => !prev)}
        >
          <Menu className="h-4 w-4" />
        </button>
      </nav>

      <MobileMenu
        open={isMobileOpen}
        sections={sections}
        activeId={activeId}
        onNavigate={handleScrollTo}
        onClose={() => setIsMobileOpen(false)}
      />
    </header>
  );
};

