"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { siteConfig } from "../data/portfolio";
import ThemeSwitcher from "./ThemeSwitcher";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Security", href: "/#methodology" },
  { label: "Experience", href: "/#experience" },
  { label: "Awards", href: "/#awards" },
  { label: "Academic", href: "/#academic" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-graphite/75 backdrop-blur-md">
      <div className="flex h-20 w-full items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-24">
        <Link
          href="/"
          className="group flex items-center gap-3 text-base font-semibold tracking-tight text-ink transition-colors hover:text-lime-soft"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-lime-accent/35 bg-charcoal text-lime-accent shadow-[0_0_16px_rgba(var(--accent-rgb),0.14)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-lime-accent"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="8 6 2 12 8 18" />
              <polyline points="16 6 22 12 16 18" />
              <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
          </span>
          <span>{siteConfig.shortName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[15px] text-muted transition-colors duration-200 hover:text-ink"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute right-0 -bottom-0.5 left-0 h-[2px] origin-left scale-x-0 rounded-full bg-lime-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>

          <a
            href={siteConfig.cvPath}
            download={siteConfig.cvFilename}
            className="inline-flex items-center gap-2 rounded-md border border-lime-accent/40 bg-charcoal px-4 py-2 text-sm font-medium text-lime-soft transition-colors hover:border-lime-accent hover:bg-lime-accent hover:text-btn-ink"
          >
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download CV</span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-ink md:hidden"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-graphite px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-4 sm:hidden">
            <span className="font-mono text-xs text-muted">Theme &amp; Mode</span>
            <ThemeSwitcher />
          </div>
        </nav>
      )}

      {/* Spring-smoothed reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-lime-accent/85"
      />
    </header>
  );
}
