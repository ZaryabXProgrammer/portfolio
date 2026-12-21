"use client";

import { useEffect, useRef, useState } from "react";

const postureChecks = [
  {
    label: "Delivery Model",
    value: "Static SSG (Next.js App Router)",
  },
  {
    label: "Tracking & Storage",
    value: "Zero analytics or cookies (local theme key only)",
  },
  {
    label: "HTTP Security Headers",
    value: "nosniff, X-Frame-Options: DENY, strict Referrer-Policy",
  },
  {
    label: "External Link Isolation",
    value: "Strict rel='noopener noreferrer' on all external links",
  },
  {
    label: "Accessibility",
    value: "Keyboard focus, skip link, Escape-close, reduced motion",
  },
];

export default function SecurityPosture() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="security-posture-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-md border border-line bg-charcoal/80 px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-lime-accent/50 hover:text-ink"
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-lime-accent"
        />
        <span>Site Posture: Static · Zero Trackers</span>
      </button>

      {open && (
        <div
          id="security-posture-panel"
          role="region"
          aria-label="Site security and privacy posture"
          className="glass-panel fixed right-4 bottom-20 left-4 z-50 rounded-xl p-5 shadow-2xl sm:absolute sm:right-0 sm:bottom-full sm:left-auto sm:mb-3 sm:w-96"
        >
          <div className="flex items-center justify-between border-b border-line/70 pb-3">
            <p className="font-mono text-xs font-medium text-lime-accent">
              Portfolio Security &amp; Privacy Posture
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close posture inspector"
              className="text-xs text-muted transition-colors hover:text-ink"
            >
              Close
            </button>
          </div>
          <dl className="mt-3.5 space-y-2.5 text-xs">
            {postureChecks.map((check) => (
              <div
                key={check.label}
                className="flex flex-col gap-0.5 border-b border-line/40 pb-2 last:border-b-0 last:pb-0"
              >
                <dt className="font-mono text-muted">{check.label}</dt>
                <dd className="text-ink/95">{check.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
