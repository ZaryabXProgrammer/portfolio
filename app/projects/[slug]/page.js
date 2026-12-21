import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import TechBadge from "../../../components/TechBadge";
import { projects } from "../../../data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <article className="mx-auto w-full max-w-5xl px-6 py-14 sm:px-10 md:py-20 lg:px-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-lime-accent"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to projects</span>
          </Link>

          <header className="mt-6 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              <span className="text-lime-soft">{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="font-display mt-3 text-4xl font-medium leading-tight text-ink sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md bg-lime-accent px-4 py-2 text-sm font-semibold text-graphite transition-colors hover:bg-lime-soft"
                >
                  View GitHub repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-lime-accent/50 bg-charcoal px-4 py-2 text-sm font-medium text-lime-soft transition-colors hover:border-lime-accent hover:bg-lime-accent hover:text-graphite"
                >
                  Visit live deployment
                </a>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technical stack">
              {project.stack.map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </ul>
          </header>

          <div className="mt-10 space-y-10">
            <section>
              <h2 className="text-2xl font-medium text-ink">Context &amp; Problem</h2>
              <p className="mt-3 max-w-2xl text-base leading-[1.8] text-muted sm:text-lg">
                {project.context}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-ink">My Contribution</h2>
              <p className="mt-3 max-w-2xl text-base leading-[1.8] text-muted sm:text-lg">
                {project.contribution}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-ink">
                Technical Approach &amp; Implementation
              </h2>
              <ul className="mt-3 max-w-2xl space-y-2.5 text-base leading-[1.8] text-muted sm:text-lg">
                {project.technicalApproach.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="rounded-lg border border-line bg-charcoal p-6">
                <h2 className="text-base font-semibold text-ink">
                  Challenges &amp; Trade-offs
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted sm:text-base">
                  {project.challenges}
                </p>
              </section>

              <section className="rounded-lg border border-line bg-charcoal p-6">
                <h2 className="text-base font-semibold text-ink">
                  What I Learned
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted sm:text-base">
                  {project.learned}
                </p>
              </section>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <section className="border-t border-line pt-10">
                <h2 className="text-2xl font-medium text-ink">
                  Project Visuals
                </h2>
                <div className="mt-6 space-y-8">
                  {project.gallery.map((item, idx) => (
                    <figure
                      key={item.src}
                      className="group overflow-hidden rounded-lg border border-line bg-charcoal"
                    >
                      <div className="relative">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 100vw, 960px"
                          className="h-auto max-h-[80vh] w-full bg-graphite object-contain"
                        />
                        <div
                          aria-hidden="true"
                          className="theme-image-tint pointer-events-none absolute inset-0 opacity-75 group-hover:opacity-20"
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="border-t border-line px-5 py-3 text-xs text-muted">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
