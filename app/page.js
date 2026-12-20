import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectsSection from "../components/ProjectsSection";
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

export default function HomePage() {
  const photoAwards = awards.filter((a) => a.image);
  const textAwards = awards.filter((a) => !a.image);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative border-b border-line/80">
          <div className="flex min-h-[82vh] w-full flex-col justify-between">
            <div className="grid w-full flex-1 items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-16 lg:py-24 xl:px-24">
              <div className="lg:col-span-7 xl:col-span-8">
                <p className="font-mono text-sm text-lime-soft">
                  {siteConfig.name} · {siteConfig.location}
                </p>

                <h1 className="mt-5 font-sans text-5xl font-bold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
                  Engineering software.
                  <span className="font-display mt-1 block font-normal italic text-lime-soft">
                    Securing it against threats.
                  </span>
                </h1>

                <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
                  {siteConfig.descriptor}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={siteConfig.cvPath}
                    download={siteConfig.cvFilename}
                    className="inline-flex items-center gap-2.5 rounded-lg bg-lime-accent px-7 py-3.5 text-[15px] font-semibold text-graphite transition-colors hover:bg-lime-soft"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span>Download CV</span>
                  </a>

                  <a
                    href="#projects"
                    className="glass-panel inline-flex items-center rounded-lg px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-lime-accent/40 hover:text-lime-soft"
                  >
                    Explore projects
                  </a>

                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-3 text-[15px] font-medium text-muted transition-colors hover:text-ink"
                  >
                    GitHub
                  </a>

                  {siteConfig.linkedin && (
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-3 text-[15px] font-medium text-muted transition-colors hover:text-ink"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              <aside
                aria-label="Academic and professional summary"
                className="glass-panel relative overflow-hidden rounded-2xl lg:col-span-5 xl:col-span-4"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-lime-accent/60 to-transparent"
                />

                {/* Editorial Portrait */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line/70 bg-graphite">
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
            </div>

            {/* Evidence Strip */}
            <div className="border-t border-line/80 bg-charcoal/55 backdrop-blur-md">
              <div className="grid w-full grid-cols-2 px-2 sm:grid-cols-4 sm:px-6 lg:px-12 xl:px-20">
                {siteConfig.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-line/70 px-4 py-7 sm:px-6 [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t sm:[&:nth-child(n+2)]:border-l sm:[&:nth-child(n+3)]:border-t-0"
                  >
                    <p className="font-display text-3xl font-medium text-lime-accent lg:text-4xl">
                      {item.metric}
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Cybersecurity Direction */}
        <section id="about" className="scroll-mt-20 border-b border-line/80">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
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
                  {aboutSection.researchInterests.map((interest) => (
                    <li
                      key={interest.title}
                      className="glass-panel glass-panel-hover rounded-xl p-6"
                    >
                      <p className="text-base font-semibold text-ink">
                        {interest.title}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {interest.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section id="experience" className="scroll-mt-20 border-b border-line/80">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
                Professional Experience
              </h2>
              <p className="text-base text-muted">
                Enterprise banking, full-stack engineering, and applied research labs
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {experiences.map((exp) => (
                <article
                  key={`${exp.organization}-${exp.role}`}
                  className="glass-panel glass-panel-hover grid gap-6 rounded-2xl p-7 md:grid-cols-12 md:p-9"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-sm text-lime-accent">
                      {exp.period}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-[15px] text-muted">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-base leading-relaxed text-ink/95">
                      {exp.summary}
                    </p>
                    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
                      {exp.contributions.map((point, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-accent"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label="Technologies"
                    >
                      {exp.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-graphite/80 px-3 py-1 font-mono text-xs text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Filterable Projects */}
        <ProjectsSection projects={projects} />

        {/* Academic Profile & Certifications */}
        <section id="academic" className="scroll-mt-20 border-b border-line/80">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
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
                    <li key={cert.title} className="py-4 first:pt-0 last:pb-0">
                      <p className="text-base font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-lime-soft/80">
                        {cert.issuer} · {cert.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Honours & Competitions */}
        <section id="awards" className="scroll-mt-20 border-b border-line/80">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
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
                <h3 className="text-base font-semibold text-ink">
                  Competition Participation &amp; Community Activities
                </h3>
                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {participation.map((item) => (
                    <article
                      key={item.title}
                      className="glass-panel glass-panel-hover flex flex-col gap-5 rounded-xl p-5 sm:flex-row sm:items-center"
                    >
                      {item.image && (
                        <div className="relative aspect-[16/11] w-full shrink-0 overflow-hidden rounded-lg border border-line bg-graphite sm:w-48">
                          <Image
                            src={item.image.src}
                            alt={item.image.alt}
                            fill
                            quality={92}
                            sizes="(max-width: 640px) 100vw, 192px"
                            className="object-contain p-1 brightness-[0.88] transition-all duration-300 hover:brightness-100"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-lime-soft/80">
                            {item.badge}
                          </span>
                          <span className="font-mono text-muted">{item.date}</span>
                        </div>
                        <h4 className="mt-1.5 text-lg font-semibold text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-sm text-muted">
                          {item.organizer}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.note}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="border-b border-line/80">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
              Technical Skills
            </h2>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="glass-panel glass-panel-hover rounded-xl p-6"
                >
                  <h3 className="font-mono text-sm font-medium text-lime-accent">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-line bg-graphite/80 px-3 py-1 text-sm text-ink/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20">
          <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
            <div className="glass-panel relative overflow-hidden rounded-2xl p-8 sm:p-14">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-accent/60 to-transparent"
              />
              <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
                Get in touch
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Open to discussions on postgraduate cybersecurity research,
                application security, and software engineering opportunities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center rounded-lg bg-lime-accent px-6 py-3.5 text-[15px] font-semibold text-graphite transition-colors hover:bg-lime-soft"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-line bg-graphite/80 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-lime-accent/40"
                >
                  GitHub Profile
                </a>
                {siteConfig.linkedin && (
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg border border-line bg-graphite/80 px-5 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-lime-accent/40"
                  >
                    LinkedIn
                  </a>
                )}
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center rounded-lg border border-line bg-graphite/80 px-5 py-3.5 text-[15px] font-medium text-lime-soft transition-colors hover:border-lime-accent"
                >
                  Download CV (PDF)
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
