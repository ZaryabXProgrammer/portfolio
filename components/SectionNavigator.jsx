"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "top", label: "Top" },
  { id: "about", label: "Background" },
  { id: "cve", label: "CVE Landscape" },
  { id: "methodology", label: "Security" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Honours" },
  { id: "academic", label: "Academic" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function SectionNavigator() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    );
    if (elements.length === 0) return;

    const handleScroll = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveIndex(SECTIONS.length - 1);
        return;
      }

      const scrollPos = window.scrollY + window.innerHeight * 0.3;
      let current = 0;
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = i;
          }
        }
      }
      setActiveIndex(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index) => {
    const target = SECTIONS[index];
    if (!target) return;
    if (target.id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isLast = activeIndex >= SECTIONS.length - 1;
  const isFirst = activeIndex === 0;
  const nextSection = !isLast ? SECTIONS[activeIndex + 1] : SECTIONS[0];

  return (
    <nav
      aria-label="Section step navigation"
      className="glass-panel fixed right-6 bottom-6 z-30 hidden items-center gap-1 rounded-full px-2 py-1.5 shadow-lg xl:flex"
    >
      <button
        type="button"
        disabled={isFirst}
        onClick={() => scrollToSection(Math.max(0, activeIndex - 1))}
        aria-label="Scroll to previous section"
        title="Previous section"
        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-charcoal-light hover:text-lime-accent disabled:cursor-not-allowed disabled:opacity-30"
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => scrollToSection(isLast ? 0 : activeIndex + 1)}
        aria-label={
          isLast ? "Back to top" : `Scroll to ${nextSection.label}`
        }
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:text-ink"
      >
        <span>{isLast ? "Top" : nextSection.label}</span>
        <svg
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-lime-accent transition-transform ${
            isLast ? "rotate-180" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </nav>
  );
}
