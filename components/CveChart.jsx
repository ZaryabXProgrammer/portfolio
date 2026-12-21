"use client";

import { useState } from "react";

function formatNumber(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

export default function CveChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const series = data.annualCves;
  const maxVal = Math.max(...series.map((d) => d.count), 1);

  const width = 640;
  const height = 165;
  const padLeft = 46;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 28;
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
    .map(
      (pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
    )
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : "";

  const yTicks = [0, 0.5, 1].map((ratio) => {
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
      <div className="w-full px-6 py-12 sm:px-10 md:py-16 lg:px-16 xl:px-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Context & 3 Clean Live Numbers */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
              Why Security Response Can&apos;t Wait
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Live NIST and CISA data shows how fast vulnerabilities are
              growing, and why security needs to be built into software from the
              start.
            </p>

            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line/70 pt-5 sm:gap-4">
              <div>
                <dt className="font-mono text-[11px] text-muted">Daily Avg</dt>
                <dd className="mt-1 font-sans text-xl font-bold tracking-tight tabular-nums text-lime-accent sm:text-3xl">
                  ~{formatNumber(data.dailyAverage)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted">Total CVEs</dt>
                <dd className="mt-1 font-sans text-xl font-bold tracking-tight tabular-nums text-ink sm:text-3xl">
                  {formatNumber(data.totalCves)}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted">Exploited</dt>
                <dd className="mt-1 font-sans text-xl font-bold tracking-tight tabular-nums text-lime-soft sm:text-3xl">
                  {formatNumber(data.kevTotal)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 font-mono text-[11px] text-muted">
              Live ·{" "}
              <a
                href="https://nvd.nist.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/80 underline decoration-line underline-offset-4 hover:text-lime-accent"
              >
                NIST NVD
              </a>{" "}
              &amp;{" "}
              <a
                href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/80 underline decoration-line underline-offset-4 hover:text-lime-accent"
              >
                CISA KEV
              </a>
              {data.kevUpdated ? ` (${data.kevUpdated})` : ""}
            </p>
          </div>

          {/* Right: Compact Interactive Chart */}
          <div className="glass-panel rounded-2xl p-5 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-ink">
                {activePoint
                  ? `${activePoint.year}: ${formatNumber(activePoint.count)} CVEs published`
                  : ""}
              </span>
              <span className="font-mono text-[11px] text-muted">
                Annual CVEs (2015–2025)
              </span>
            </div>

            <div className="w-full">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Annual CVE growth from 2015 to 2025"
                className="h-auto w-full"
              >
                <defs>
                  <linearGradient id="cveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--accent)"
                      stopOpacity="0.26"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--accent)"
                      stopOpacity="0.01"
                    />
                  </linearGradient>
                </defs>

                {yTicks.map((tick) => (
                  <g key={tick.val}>
                    <line
                      x1={padLeft}
                      y1={tick.y}
                      x2={width - padRight}
                      y2={tick.y}
                      stroke="var(--border-subtle)"
                      strokeOpacity="0.55"
                      strokeDasharray="3 4"
                    />
                    <text
                      x={padLeft - 10}
                      y={tick.y + 4}
                      textAnchor="end"
                      fill="var(--text-muted)"
                      fontSize="10"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {tick.val >= 1000
                        ? `${(tick.val / 1000).toFixed(tick.val % 1000 === 0 ? 0 : 1)}k`
                        : tick.val}
                    </text>
                  </g>
                ))}

                {areaPath && <path d={areaPath} fill="url(#cveAreaGrad)" />}

                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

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
                      <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? "var(--accent)" : "var(--bg-base)"}
                        stroke="var(--accent)"
                        strokeWidth="1.8"
                      />
                      <text
                        x={pt.x}
                        y={height - 10}
                        textAnchor="middle"
                        fill={
                          isActive ? "var(--text-primary)" : "var(--text-muted)"
                        }
                        fontSize="10"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        {pt.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Compact 2-column personal takeaway */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="glass-panel rounded-xl p-5">
            <h3 className="font-display text-xl font-medium text-lime-accent">
              What I bring today
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
              Production web and mobile engineering experience, understanding
              how real systems are built, where gaps slip in, and how to ship
              safe security fixes.
            </p>
          </div>
          <div className="glass-panel rounded-xl p-5">
            <h3 className="font-display text-xl font-medium text-lime-soft">
              What I am studying next
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
              Building deeper security foundations through labs and a planned
              master&apos;s in cybersecurity to help prevent flaws earlier in
              software design, growing as an application security engineer and
              researcher.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
