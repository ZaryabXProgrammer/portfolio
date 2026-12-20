import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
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
        <section className="border-b border-line">
          <div className="mx-auto grid w-full max-w-[1680px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-28 xl:px-20">
            <div className="lg:col-span-7 xl:col-span-8">
              <p className="font-mono text-sm text-lime-soft">
                {siteConfig.name}
              </p>
              <h1 className="mt-4 text-5xl font-medium leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                {siteConfig.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.descriptor}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center gap-2 rounded-md bg-lime-accent px-5 py-2.5 text-sm font-semibold text-graphite transition-colors hover:bg-lime-soft"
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
                  className="inline-flex items-center rounded-md border border-line bg-charcoal px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-muted/60 hover:bg-charcoal-light"
                >
                  Explore projects
                </a>

                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  GitHub
                </a>

                {siteConfig.linkedin && (
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>

            <aside
              aria-label="Academic and professional summary"
              className="rounded-lg border border-line bg-charcoal p-6 lg:col-span-5 xl:col-span-4"
            >
              <dl className="divide-y divide-line">
                {siteConfig.dossierStats.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="font-mono text-xs text-muted">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* Evidence Strip */}
          <div className="border-t border-line bg-charcoal/50">
            <div className="mx-auto grid w-full max-w-[1680px] grid-cols-2 divide-y divide-line sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-4 lg:px-8 xl:px-14">
              {siteConfig.highlights.map((item) => (
                <div key={item.label} className="px-6 py-6 sm:px-8">
                  <p className="font-display text-2xl font-medium text-lime-accent">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Cybersecurity Direction */}
        <section id="about" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <h2 className="text-3xl font-medium text-ink sm:text-4xl">
              About &amp; Security Direction
            </h2>

            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="space-y-5 text-base leading-relaxed text-muted lg:col-span-6">
                {aboutSection.paragraphs.map((text, idx) => (
                  <p key={idx} className="max-w-2xl">
                    {text}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-sm font-semibold text-ink">
                  Research &amp; Study Interests
                </h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {aboutSection.researchInterests.map((interest) => (
                    <li
                      key={interest.title}
                      className="rounded-lg border border-line bg-charcoal p-4"
                    >
                      <p className="text-sm font-medium text-ink">
                        {interest.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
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
        <section id="experience" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="text-3xl font-medium text-ink sm:text-4xl">
                Professional Experience
              </h2>
              <p className="text-sm text-muted">
                Enterprise banking, full-stack engineering, and applied research labs
              </p>
            </div>

            <div className="mt-10 divide-y divide-line border-t border-line">
              {experiences.map((exp) => (
                <article
                  key={`${exp.organization}-${exp.role}`}
                  className="grid gap-4 py-8 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-lime-soft">
                      {exp.period}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-ink">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <p className="text-sm leading-relaxed text-ink/90">
                      {exp.summary}
                    </p>
                    <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-muted">
                      {exp.contributions.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-accent/80"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul
                      className="mt-4 flex flex-wrap gap-1.5"
                      aria-label="Technologies"
                    >
                      {exp.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-line bg-charcoal px-2.5 py-0.5 font-mono text-[11px] text-muted"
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

        {/* Selected Projects */}
        <section id="projects" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="text-3xl font-medium text-ink sm:text-4xl">
                Selected Projects
              </h2>
              <p className="text-sm text-muted">
                Security tooling, thesis architecture, ML classification, and Web3 systems
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Academic Profile & Certifications */}
        <section id="academic" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <h2 className="text-3xl font-medium text-ink sm:text-4xl">
              Academic Profile &amp; Certifications
            </h2>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              <div className="rounded-lg border border-line bg-charcoal p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-lime-soft">
                    {education.period}
                  </span>
                  <span className="rounded border border-lime-accent/35 bg-graphite px-2.5 py-0.5 font-mono text-xs font-medium text-lime-accent">
                    CGPA {education.cgpa}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {education.institution} · {education.location}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {education.credits}
                </p>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs font-medium text-muted">
                    Undergraduate Thesis · Supervised by Dr. Shariq Mahmood Khan
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {education.thesis}
                  </p>
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs font-medium text-muted">
                    Relevant Coursework
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded border border-line bg-graphite px-2.5 py-1 text-xs text-ink/90"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-charcoal p-6 lg:col-span-5">
                <h3 className="text-base font-semibold text-ink">
                  Cybersecurity &amp; Networking Certifications
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {certifications.map((cert) => (
                    <li key={cert.title} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-muted">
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
        <section id="awards" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h2 className="text-3xl font-medium text-ink sm:text-4xl">
                Honours &amp; Competitions
              </h2>
              <p className="text-sm text-muted">
                Hackathon placements, university competitions, and engineering recognition
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {photoAwards.map((award) => (
                <article
                  key={award.title}
                  className="overflow-hidden rounded-lg border border-line bg-charcoal"
                >
                  <div className="relative aspect-[16/10] w-full border-b border-line bg-graphite">
                    <Image
                      src={award.image.src}
                      alt={award.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-lime-accent">
                        {award.highlight}
                      </span>
                      <span className="font-mono text-muted">{award.date}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-ink">
                      {award.title}
                    </h3>
                    <p className="text-xs text-muted">{award.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {award.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {textAwards.length > 0 && (
              <div className="mt-6 space-y-4">
                {textAwards.map((award) => (
                  <article
                    key={award.title}
                    className="rounded-lg border border-line bg-charcoal p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-lime-accent">
                        {award.highlight}
                      </span>
                      <span className="font-mono text-muted">{award.date}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-ink">
                      {award.title} — {award.issuer}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
                      {award.description}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {participation.length > 0 && (
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-sm font-semibold text-ink">
                  Competition Participation &amp; IEEE Activities
                </h3>
                <div className="mt-4 space-y-4">
                  {participation.map((item) => (
                    <article
                      key={item.title}
                      className="flex flex-col gap-5 rounded-lg border border-line bg-charcoal/70 p-4 sm:flex-row sm:items-center"
                    >
                      {item.image && (
                        <div className="relative aspect-[800/577] w-full shrink-0 overflow-hidden rounded border border-line bg-graphite sm:w-44">
                          <Image
                            src={item.image.src}
                            alt={item.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 176px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-muted">
                            Participant · IEEE NEDUET
                          </span>
                          <span className="font-mono text-muted">{item.date}</span>
                        </div>
                        <h4 className="mt-1 text-base font-semibold text-ink">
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
          </div>
        </section>

        {/* Technical Skills */}
        <section className="border-b border-line">
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <h2 className="text-3xl font-medium text-ink sm:text-4xl">
              Technical Skills
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-lg border border-line bg-charcoal p-5"
                >
                  <h3 className="font-mono text-xs font-medium text-lime-soft">
                    {group.category}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-line bg-graphite px-2.5 py-1 text-xs text-ink/90"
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
          <div className="mx-auto w-full max-w-[1680px] px-6 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20">
            <div className="rounded-lg border border-line bg-charcoal p-8 sm:p-12">
              <h2 className="text-3xl font-medium text-ink sm:text-4xl">
                Get in touch
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Open to discussions on postgraduate cybersecurity research,
                application security, and software engineering opportunities.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center rounded-md bg-lime-accent px-5 py-2.5 text-sm font-semibold text-graphite transition-colors hover:bg-lime-soft"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-line bg-graphite px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-muted/60"
                >
                  GitHub Profile
                </a>
                {siteConfig.linkedin && (
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-line bg-graphite px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-muted/60"
                  >
                    LinkedIn
                  </a>
                )}
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  className="inline-flex items-center rounded-md border border-line bg-graphite px-4 py-2.5 text-sm font-medium text-lime-soft transition-colors hover:border-lime-accent"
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
