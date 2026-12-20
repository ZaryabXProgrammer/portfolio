"use client";

import { useState } from "react";
import { motion } from "framer-motion";

function formatNumber(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

export default function CveChart({ data }) {
  const [view, setView] = useState("nvd");
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const series = view === "nvd" ? data.annualCves : data.kevAnnual;
  const maxVal = Math.max(...series.map((d) => d.count), 1);

  const width = 920;
  const height = 300;
  const padLeft = 64;
  const padRight = 28;
  const padTop = 24;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (series.length - 1)) * plotW;
    const y = padTop + plotH - (item.count / (maxVal * 1.12)) * plotH;
    return { ...item, x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : "";

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const val = Math.round(maxVal * 1.12 * ratio);
    const y = padTop + plotH - ratio * plotH;
    return { val, y };
  });

  const activePoint =
    hoveredIdx !== null && points[hoveredIdx]
      ? points[hoveredIdx]
      : points[points.length - 1];

  return (
    <section
      id="cve"
      aria-label="Global vulnerability disclosure growth"
      className="scroll-mt-20 border-b border-line/80"
    >
      <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
              Why Security Response Can&apos;t Wait
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Live data from NIST and CISA shows the current pace of software
              risk. Hundreds of new vulnerabilities appear every day, attackers
              exploit them faster than teams can react, and it needs urgent
              attention.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select vulnerability dataset"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={view === "nvd"}
              onClick={() => {
                setView("nvd");
                setHoveredIdx(null);
              }}
              className={`relative cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                view === "nvd"
                  ? "text-btn-ink"
                  : "border border-line bg-charcoal/70 text-muted hover:border-muted/60 hover:text-ink"
              }`}
            >
              {view === "nvd" && (
                <motion.span
                  layoutId="cve-view-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-md bg-lime-accent"
                />
              )}
              <span className="relative z-10">Annual CVEs (NIST NVD)</span>
            </button>
            <button
              type="button"
              aria-pressed={view === "kev"}
              onClick={() => {
                setView("kev");
                setHoveredIdx(null);
              }}
              className={`relative cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                view === "kev"
                  ? "text-btn-ink"
                  : "border border-line bg-charcoal/70 text-muted hover:border-muted/60 hover:text-ink"
              }`}
            >
              {view === "kev" && (
                <motion.span
                  layoutId="cve-view-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-md bg-lime-accent"
                />
              )}
              <span className="relative z-10">Actively Exploited (CISA KEV)</span>
            </button>
          </div>
        </div>

        {/* Live Telemetry Summary Strip */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="glass-panel rounded-2xl p-7 sm:p-8">
            <p className="font-mono text-sm font-medium text-ink/80">
              Daily Disclosure Pace (30-Day Avg)
            </p>
            <p className="mt-3 font-sans text-4xl font-bold tracking-tight tabular-nums text-lime-accent sm:text-5xl">
              ~{formatNumber(data.dailyAverage)}
              <span className="ml-1.5 text-xl font-medium text-lime-soft sm:text-2xl">
                / day
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              {formatNumber(data.last30DaysCves)} CVEs published in the last 30 days
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-7 sm:p-8">
            <p className="font-mono text-sm font-medium text-ink/80">
              Total CVEs Indexed (NIST NVD)
            </p>
            <p className="mt-3 font-sans text-4xl font-bold tracking-tight tabular-nums text-ink sm:text-5xl">
              {formatNumber(data.totalCves)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              Total vulnerabilities recorded across software and platforms
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-7 sm:p-8">
            <p className="font-mono text-sm font-medium text-ink/80">
              Known Exploited (CISA KEV)
            </p>
            <p className="mt-3 font-sans text-4xl font-bold tracking-tight tabular-nums text-lime-soft sm:text-5xl">
              {formatNumber(data.kevTotal)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              Confirmed actively exploited in the wild
              {data.kevUpdated ? ` · Updated ${data.kevUpdated}` : ""}
            </p>
          </div>
        </div>

        {/* Interactive SVG Chart */}
        <div className="glass-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-base font-medium text-ink">
                {activePoint
                  ? `${activePoint.year}: ${formatNumber(activePoint.count)} ${
                      view === "nvd" ? "CVEs published" : "KEVs added"
                    }`
                  : ""}
              </span>
              <span className="hidden text-sm text-muted sm:inline">
                (hover or tap any point to inspect)
              </span>
            </div>

            <span className="inline-flex items-center gap-2 rounded-md border border-line bg-graphite/80 px-3 py-1 font-mono text-xs text-muted">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-lime-accent"
              />
              {data.isLive
                ? "Live synced · NIST NVD & CISA KEV"
                : "Source · NIST NVD & CISA KEV"}
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={
                view === "nvd"
                  ? "Line chart showing annual CVE growth from 2015 to 2025"
                  : "Line chart showing annual CISA Known Exploited Vulnerabilities added"
              }
              className="h-auto w-full min-w-[540px]"
            >
              <defs>
                <linearGradient id="cveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity="0.28"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent)"
                    stopOpacity="0.01"
                  />
                </linearGradient>
              </defs>

              {/* Horizontal grid lines + Y-axis labels */}
              {yTicks.map((tick) => (
                <g key={tick.val}>
                  <line
                    x1={padLeft}
                    y1={tick.y}
                    x2={width - padRight}
                    y2={tick.y}
                    stroke="var(--border-subtle)"
                    strokeOpacity="0.65"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={padLeft - 12}
                    y={tick.y + 4}
                    textAnchor="end"
                    fill="var(--text-muted)"
                    fontSize="11"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {tick.val >= 1000
                      ? `${(tick.val / 1000).toFixed(tick.val % 1000 === 0 ? 0 : 1)}k`
                      : tick.val}
                  </text>
                </g>
              ))}

              {/* Area fill */}
              {areaPath && <path d={areaPath} fill="url(#cveAreaGrad)" />}

              {/* Line stroke */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}

              {/* Data points & X-axis labels */}
              {points.map((pt, idx) => {
                const isActive =
                  hoveredIdx === idx ||
                  (hoveredIdx === null && idx === points.length - 1);
                return (
                  <g
                    key={pt.year}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${pt.year}: ${formatNumber(pt.count)}`}
                    className="cursor-pointer outline-none"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="14"
                      fill="transparent"
                    />
                    {isActive && (
                      <line
                        x1={pt.x}
                        y1={pt.y}
                        x2={pt.x}
                        y2={padTop + plotH}
                        stroke="var(--accent)"
                        strokeOpacity="0.35"
                        strokeDasharray="2 3"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 5.5 : 3.5}
                      fill={isActive ? "var(--accent)" : "var(--bg-base)"}
                      stroke="var(--accent)"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={height - 14}
                      textAnchor="middle"
                      fill={
                        isActive ? "var(--text-primary)" : "var(--text-muted)"
                      }
                      fontSize="11"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {pt.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line/60 pt-4 text-xs text-muted">
            <span>
              Sources:{" "}
              <a
                href="https://nvd.nist.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/85 underline decoration-line underline-offset-4 transition-colors hover:text-lime-accent"
              >
                NIST NVD API v2.0
              </a>{" "}
              &amp;{" "}
              <a
                href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/85 underline decoration-line underline-offset-4 transition-colors hover:text-lime-accent"
              >
                CISA KEV Catalog
              </a>
            </span>
            <span className="font-mono">Revalidated server-side every 24h</span>
          </div>
        </div>

        {/* Personal Bridge: Why this matters to my work & study */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-7 sm:p-9">
            <h3 className="font-display text-2xl font-medium text-lime-accent sm:text-[1.65rem]">
              What I bring today
            </h3>
            <p className="mt-3 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
              Hands-on software engineering experience on production web and
              mobile systems. I understand how real codebases are built, where
              security gaps slip in under deadlines, and how to ship fixes
              without breaking users.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7 sm:p-9">
            <h3 className="font-display text-2xl font-medium text-lime-soft sm:text-[1.65rem]">
              What I am studying next
            </h3>
            <p className="mt-3 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
              I am still learning and building depth through hands-on security
              labs and a planned master&apos;s in cybersecurity. My goal is to
              help prevent these flaws earlier in software design rather than
              only reacting after a CVE is published, growing as an application
              security engineer and researcher.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
