import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TypingHeadline from "../components/TypingHeadline";
import {
  MotionEntrance,
  MotionReveal,
  ParallaxBackdrop,
} from "../components/MotionReveal";
import SecurityExplorer from "../components/SecurityExplorer";
import CveChart from "../components/CveChart";
import ProjectsSection from "../components/ProjectsSection";
import TechBadge from "../components/TechBadge";
import IssuerLogo from "../components/IssuerLogo";
import { getLiveSecurityMetrics } from "../lib/cveData";
import {
  siteConfig,
  aboutSection,
  experiences,
  projects,
  education,
  certifications,
  awards,
  participation,
  skillGroups,
} from "../data/portfolio";

export default async function HomePage() {
  const securityMetrics = await getLiveSecurityMetrics();
  const photoAwards = awards.filter((a) => a.image);
  const textAwards = awards.filter((a) => !a.image);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-line/80">
          {/* Softly blurred atmospheric graduation milestone backdrop with light parallax */}
          <ParallaxBackdrop className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/hero-graduation.jpg"
              alt=""
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center opacity-[0.45] blur-[2px] contrast-[1.04]"
            />
            <div
              aria-hidden="true"
              className="theme-image-tint absolute inset-0 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite/80 via-graphite/45 to-graphite/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/85 via-transparent to-graphite/35" />
          </ParallaxBackdrop>

          <div className="relative z-10 flex min-h-[82vh] w-full flex-col justify-between">
            <div className="grid w-full flex-1 items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-24 xl:px-24">
              <div className="lg:col-span-7 xl:col-span-8">
                <p className="font-mono text-sm text-lime-soft">
                  {siteConfig.name} · {siteConfig.location}
                </p>

                <TypingHeadline />

                <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
                  {siteConfig.descriptor}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-lime-accent px-7 py-3.5 text-[15px] font-semibold text-graphite transition-colors hover:bg-lime-soft"
                  >
                    <span>Explore projects</span>
                  </a>

                  <a
                    href="#contact"
                    className="glass-panel inline-flex items-center rounded-lg px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-lime-accent/40 hover:text-lime-soft"
                  >
                    Get in touch
                  </a>

                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="glass-panel inline-flex h-[50px] w-[50px] items-center justify-center rounded-lg text-muted transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>

                  {siteConfig.linkedin && (
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      title="LinkedIn"
                      className="glass-panel inline-flex h-[50px] w-[50px] items-center justify-center rounded-lg text-muted transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
                    >
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <MotionEntrance className="lg:col-span-5 xl:col-span-4">
                <aside
                  aria-label="Academic and professional summary"
                  className="glass-panel relative overflow-hidden rounded-2xl"
                >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-lime-accent/60 to-transparent"
                />

                {/* Editorial Portrait */}
                <div className="group relative aspect-[4/3] w-full overflow-hidden border-b border-line/70 bg-graphite">
                  <Image
                    src="/images/zaryab-portrait.jpg"
                    alt="Graduation portrait of Syed Muhammad Zaryab Haider Naqvi, B.S. Computer Science, NEDUET"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top brightness-[0.95] contrast-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="theme-image-tint pointer-events-none absolute inset-0 opacity-75 group-hover:opacity-25"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-85"
                  />
                  <div className="absolute right-5 bottom-3.5 left-5 flex items-center justify-between">
                    <span className="font-mono text-xs text-lime-soft">
                      B.S. Computer Science · NEDUET
                    </span>
                    <span className="rounded-full border border-lime-accent/35 bg-graphite/80 px-2.5 py-0.5 font-mono text-[11px] text-lime-accent backdrop-blur-md">
                      Class of 2025
                    </span>
                  </div>
                </div>

                <div className="p-7">
                  <dl className="divide-y divide-line/70">
                    {siteConfig.dossierStats.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0"
                      >
                        <dt className="font-mono text-xs text-muted">
                          {item.label}
                        </dt>
                        <dd className="text-[15px] font-medium text-ink">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
              </MotionEntrance>
            </div>

            {/* Evidence Strip */}
            <div className="border-t border-line/80 bg-charcoal/70 backdrop-blur-xl">
              <div className="grid w-full grid-cols-2 sm:grid-cols-4">
                {siteConfig.highlights.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group relative flex flex-col justify-between border-line/70 px-6 py-6 transition-colors hover:bg-charcoal-light/45 sm:px-8 sm:py-7 [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t sm:[&:nth-child(n+2)]:border-l sm:[&:nth-child(n+3)]:border-t-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-lime-accent transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-lime-soft/85">
                        {item.kicker}
                      </span>
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-muted opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime-accent group-hover:opacity-100"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </div>

                    <p className="mt-3 font-sans text-2xl font-bold tracking-tight tabular-nums text-ink transition-colors group-hover:text-lime-accent lg:text-3xl">
                      {item.metric}
                    </p>

                    <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Cybersecurity Direction */}
        <section id="about" className="scroll-mt-20 border-b border-line/80">
          <MotionReveal className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
              About &amp; Security Direction
            </h2>

            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              <div className="space-y-6 text-base leading-[1.85] text-muted sm:text-[17px] lg:col-span-6">
                {aboutSection.paragraphs.map((text, idx) => (
                  <p key={idx} className="max-w-3xl">
                    {text}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-base font-semibold text-ink">
                  Research &amp; Study Interests
                </h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {aboutSection.researchInterests.map((interest, idx) => (
                    <li
                      key={interest.title}
                      className="glass-panel glass-panel-hover group rounded-xl p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-lime-accent/25 bg-graphite/90 text-lime-accent transition-colors group-hover:border-lime-accent/60"
                      >
                        {idx === 0 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="5" y="2" width="14" height="20" rx="2" />
                            <line x1="12" y1="18" x2="12.01" y2="18" />
                          </svg>
                        )}
                        {idx === 1 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        )}
                        {idx === 2 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        )}
                        {idx === 3 && (
                          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                          </svg>
                        )}
                      </span>
                      <p className="mt-4 text-base font-semibold text-ink">
                        {interest.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {interest.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>
        </section>

        {/* Live NIST NVD & CISA KEV Threat Landscape */}
        <MotionReveal offset={16}>
          <CveChart data={securityMetrics} />
        </MotionReveal>

        {/* Interactive Security Architecture Explorer */}
        <MotionReveal offset={16}>
          <SecurityExplorer />
        </MotionReveal>

        {/* Professional Experience */}
        <section id="experience" className="scroll-mt-20 border-b border-line/80">
          <MotionReveal className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
                Professional Experience
              </h2>
              <p className="text-base text-muted">
                Enterprise banking, full-stack engineering, and applied research labs
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {experiences.map((exp, idx) => {
                const isCurrent = idx === 0;
                return (
                  <article
                    key={`${exp.organization}-${exp.role}`}
                    className={`glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-8 md:p-11 ${
                      isCurrent ? "border-lime-accent/30" : ""
                    }`}
                  >
                    {isCurrent && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-accent/65 to-transparent"
                      />
                    )}

                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                      <div
                        className={`lg:col-span-4 ${
                          isCurrent
                            ? "border-l-2 border-lime-accent pl-5"
                            : "border-l border-line pl-5"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-medium text-lime-accent">
                            {exp.period}
                          </span>
                          <span className="rounded border border-line bg-graphite/80 px-2.5 py-0.5 font-mono text-xs text-muted">
                            {exp.type}
                          </span>
                        </div>

                        <h3 className="font-display mt-3 text-2xl font-medium leading-snug text-ink sm:text-3xl">
                          {exp.role}
                        </h3>

                        <p className="mt-2 text-base font-medium text-ink/85 sm:text-lg">
                          {exp.organization}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-muted">
                          {exp.location}
                        </p>
                      </div>

                      <div className="lg:col-span-8">
                        <p className="text-lg leading-relaxed text-ink/95">
                          {exp.summary}
                        </p>

                        <ul className="mt-5 space-y-3.5 border-t border-line/60 pt-5 text-base leading-[1.8] text-muted">
                          {exp.contributions.map((point, pointIdx) => (
                            <li key={pointIdx} className="flex gap-3.5">
                              <span
                                aria-hidden="true"
                                className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-accent"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <ul
                          className="mt-6 flex flex-wrap gap-2"
                          aria-label="Technologies"
                        >
                          {exp.stack.map((tech) => (
                            <TechBadge key={tech} name={tech} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </MotionReveal>
        </section>

        {/* Honours & Competitions */}
        <section id="awards" className="scroll-mt-20 border-b border-line/80">
          <MotionReveal className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
                Honours &amp; Competitions
              </h2>
              <p className="text-base text-muted">
                Hackathon placements, university competitions, and engineering recognition
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {photoAwards.map((award) => (
                <article
                  key={award.title}
                  className="glass-panel glass-panel-hover group overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-line/70 bg-graphite">
                    <Image
                      src={award.image.src}
                      alt={award.image.alt}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={
                        award.image.fit === "contain"
                          ? "object-contain p-2 brightness-[0.88] transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-95"
                          : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="theme-image-tint pointer-events-none absolute inset-0 group-hover:opacity-30"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-lime-accent/40 bg-graphite/85 px-3 py-1 font-mono text-xs font-medium text-lime-accent backdrop-blur-md">
                      {award.highlight}
                    </span>
                  </div>
                  <div className="p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-sm text-muted">{award.issuer}</span>
                      <span className="font-mono text-muted">{award.date}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold text-ink">
                      {award.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {award.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {textAwards.length > 0 && (
              <div className="mt-8 space-y-4">
                {textAwards.map((award) => (
                  <article
                    key={award.title}
                    className="glass-panel glass-panel-hover rounded-2xl p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-mono text-lime-accent">
                        {award.highlight}
                      </span>
                      <span className="font-mono text-muted">{award.date}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold text-ink">
                      {award.title} · {award.issuer}
                    </h3>
                    <p className="mt-2.5 max-w-4xl text-[15px] leading-relaxed text-muted">
                      {award.description}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {participation.length > 0 && (
              <div className="mt-12 border-t border-line/70 pt-8">
                <h3 className="text-sm font-semibold text-muted">
                  Fellowships, Competitions &amp; Community Activities
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {participation.map((item) => (
                    <article
                      key={item.title}
                      className="glass-panel glass-panel-hover group/cert flex flex-col overflow-hidden rounded-xl"
                    >
                      {item.image && (
                        <div className="relative h-48 w-full overflow-hidden border-b border-line/70 bg-graphite sm:h-52">
                          <Image
                            src={item.image.src}
                            alt={item.image.alt}
                            fill
                            quality={92}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-contain p-2 brightness-[0.86] transition-all duration-300 group-hover/cert:scale-[1.02] group-hover/cert:brightness-100"
                          />
                          <div
                            aria-hidden="true"
                            className="theme-image-tint pointer-events-none absolute inset-0 group-hover/cert:opacity-25"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono text-lime-soft/80">
                            {item.badge}
                          </span>
                          <span className="font-mono text-muted">{item.date}</span>
                        </div>
                        <h4 className="mt-1.5 text-base font-semibold text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-muted">
                          {item.organizer}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {item.note}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </MotionReveal>
        </section>

        {/* Academic Profile & Certifications */}
        <section id="academic" className="scroll-mt-20 border-b border-line/80">
          <MotionReveal className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
              Academic Profile &amp; Certifications
            </h2>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="glass-panel relative overflow-hidden rounded-2xl p-8 lg:col-span-7 lg:p-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-accent/50 to-transparent"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm text-lime-soft">
                    {education.period}
                  </span>
                  <span className="rounded-full border border-lime-accent/40 bg-lime-accent/10 px-3.5 py-1 font-mono text-sm font-medium text-lime-accent">
                    CGPA {education.cgpa}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold text-ink sm:text-3xl">
                  {education.degree}
                </h3>
                <p className="mt-1.5 text-base text-muted">
                  {education.institution} · {education.location}
                </p>
                <p className="mt-1 font-mono text-sm text-muted">
                  {education.credits}
                </p>

                <div className="mt-7 border-t border-line/70 pt-6">
                  <p className="text-sm font-medium text-muted">
                    Undergraduate Thesis · Supervised by Dr. Shariq Mahmood Khan
                  </p>
                  <p className="mt-1.5 text-lg font-medium text-ink">
                    {education.thesis}
                  </p>
                </div>

                <div className="mt-7 border-t border-line/70 pt-6">
                  <p className="text-sm font-medium text-muted">
                    Relevant Coursework
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-md border border-line bg-graphite/80 px-3.5 py-1.5 text-sm text-ink/90"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-8 lg:col-span-5 lg:p-10">
                <h3 className="text-xl font-semibold text-ink">
                  Cybersecurity &amp; Networking Certifications
                </h3>
                <ul className="mt-6 divide-y divide-line/70">
                  {certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-3.5">
                        <IssuerLogo issuer={cert.issuer} />
                        <div>
                          <p className="text-base font-medium text-ink">
                            {cert.title}
                          </p>
                          <p className="mt-1 font-mono text-xs text-lime-soft/80">
                            {cert.issuer} · {cert.date}
                          </p>
                        </div>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 shrink-0 rounded-md border border-line bg-graphite/80 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
                        >
                          Verify
                          <span className="sr-only"> {cert.title}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>
        </section>

        {/* Interactive Filterable Projects */}
        <MotionReveal offset={16}>
          <ProjectsSection projects={projects} />
        </MotionReveal>

        {/* Technical Skills */}
        <section className="border-b border-line/80">
          <MotionReveal className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
                Technical Skills
              </h2>
              <p className="text-base text-muted">
                Languages, enterprise backends, security tooling, and mobile platforms
              </p>
            </div>

            <div className="glass-panel mt-12 divide-y divide-line/70 rounded-2xl px-6 sm:px-8">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center"
                >
                  <h3 className="font-mono text-sm font-medium text-lime-accent lg:col-span-3">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2.5 lg:col-span-9">
                    {group.items.map((item) => (
                      <TechBadge key={item} name={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </MotionReveal>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20">
          <MotionReveal offset={14} className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="glass-panel relative overflow-hidden rounded-2xl p-8 sm:p-14">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-accent/60 to-transparent"
              />
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-lime-soft">
                    {siteConfig.location}
                  </p>
                  <h2 className="font-display mt-3 text-4xl font-medium text-ink sm:text-5xl">
                    Get in touch
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    Open to discussions on postgraduate cybersecurity research,
                    application security, and software engineering opportunities.
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center justify-between rounded-xl bg-lime-accent px-6 py-4 text-[15px] font-semibold text-graphite transition-colors hover:bg-lime-soft"
                  >
                    <span>{siteConfig.email}</span>
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </a>

                  <div className="grid grid-cols-3 gap-2.5">
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-xl border border-line bg-graphite/80 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-lime-accent/50 hover:text-lime-soft"
                    >
                      GitHub
                    </a>
                    {siteConfig.linkedin && (
                      <a
                        href={siteConfig.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-xl border border-line bg-graphite/80 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-lime-accent/50 hover:text-lime-soft"
                      >
                        LinkedIn
                      </a>
                    )}
                    <a
                      href={siteConfig.cvPath}
                      download={siteConfig.cvFilename}
                      className="inline-flex items-center justify-center rounded-xl border border-line bg-graphite/80 px-4 py-3 text-sm font-medium text-lime-soft transition-colors hover:border-lime-accent"
                    >
                      CV (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
