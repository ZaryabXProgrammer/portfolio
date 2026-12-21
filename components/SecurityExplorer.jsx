"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const tracks = [
  {
    id: "mobile",
    label: "Mobile & Client Security",
    domain: "Trust-Boundary Thinking",
    summary:
      "How I reason about security when software runs on devices and networks outside my control.",
    stages: [
      {
        step: "01",
        name: "Untrusted Client Environment",
        threat:
          "Software on a user's phone runs in an environment the developer does not control. Devices can be modified, inspected, or targeted by malicious apps.",
        defense:
          "Treat the client as untrusted by design. Keep critical decisions on the server, minimize sensitive data stored locally, and add runtime checks to spot unsafe environments early.",
      },
      {
        step: "02",
        name: "Data in Transit",
        threat:
          "Mobile apps constantly move across public Wi-Fi, cellular networks, and proxies where traffic can be intercepted or altered.",
        defense:
          "Verify every connection strictly between client and server, and design the app to fail safely rather than silently downgrading security.",
      },
      {
        step: "03",
        name: "Server & Authorization Boundaries",
        threat:
          "Client protections mean little if backend APIs trust incoming parameters or let one session reach another user's data.",
        defense:
          "Enforce identity and permission checks server-side on every request, review critical code paths for logic flaws, and keep busy endpoints resilient under load.",
      },
    ],
  },
  {
    id: "scanner",
    label: "Web Vulnerability Scanner",
    domain: "OWASP Tooling (Python)",
    summary:
      "How my Python scanner reduces false positives by pairing passive inspection with controlled active verification.",
    stages: [
      {
        step: "01",
        name: "Passive Security Checks",
        threat:
          "Missing HTTP security headers, weak SSL/TLS settings, and unnecessary open ports.",
        defense:
          "Check response headers, SSL/TLS certificates, and open services without changing anything on the target site, giving a clear starting picture of its risks.",
      },
      {
        step: "02",
        name: "Safe Active Testing",
        threat:
          "Input-handling bugs like XSS, CSRF, and SQL Injection hidden behind web forms and URL parameters.",
        defense:
          "Run safe, limited test inputs in authorized labs to see how the site handles untrusted user data.",
      },
      {
        step: "03",
        name: "Exploitability Confirmation",
        threat:
          "Too many false alarms from basic checks that guess at problems without proving they are real.",
        defense:
          "Compare passive findings with active test results to confirm a bug is actually exploitable, then link it to a clear fix.",
      },
    ],
  },
];

export default function SecurityExplorer() {
  const [activeTrackId, setActiveTrackId] = useState("mobile");
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeTrack =
    tracks.find((t) => t.id === activeTrackId) || tracks[0];
  const activeStage = activeTrack.stages[activeStageIdx] || activeTrack.stages[0];

  const handleTrackChange = (trackId) => {
    setActiveTrackId(trackId);
    setActiveStageIdx(0);
  };

  return (
    <section
      id="methodology"
      aria-label="Security architecture methodology"
      className="scroll-mt-20 border-b border-line/80"
    >
      <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
            How I Think About Security
          </h2>

          <div
            role="group"
            aria-label="Select security domain"
            className="flex flex-wrap gap-2"
          >
            {tracks.map((track) => {
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleTrackChange(track.id)}
                  className={`relative cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-btn-ink"
                      : "border border-line bg-charcoal/70 text-muted hover:border-muted/60 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="security-track-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md bg-lime-accent"
                    />
                  )}
                  <span className="relative z-10">{track.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel mt-10 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-6">
            <p className="max-w-3xl text-base text-ink/90 sm:text-lg">
              {activeTrack.summary}
            </p>
            <span className="rounded-md border border-lime-accent/35 bg-graphite px-3 py-1 font-mono text-xs text-lime-soft">
              {activeTrack.domain}
            </span>
          </div>

          {/* Interactive 3-Stage Pipeline */}
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {activeTrack.stages.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`group flex cursor-pointer flex-col items-start rounded-xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-lime-accent bg-graphite/90"
                      : "border-line/80 bg-graphite/40 hover:border-muted/60"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-lime-accent" : "text-muted"
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? "bg-lime-accent" : "bg-line"
                      }`}
                    />
                  </div>
                  <span className="mt-2.5 text-base font-semibold text-ink">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTrack.id}-${activeStage.step}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 grid gap-5 rounded-xl border border-line/80 bg-graphite/75 p-6 md:grid-cols-2"
            >
              <div>
                <p className="font-mono text-xs text-muted">
                  Risk / Failure Mode
                </p>
                <p className="mt-2 text-base leading-relaxed text-ink/90">
                  {activeStage.threat}
                </p>
              </div>
              <div className="border-t border-line/70 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                <p className="font-mono text-xs text-lime-accent">
                  Engineering &amp; Defensive Control
                </p>
                <p className="mt-2 text-base leading-relaxed text-ink/90">
                  {activeStage.defense}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
