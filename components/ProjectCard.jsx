import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-charcoal transition-colors hover:border-muted/60">
      <div>
        {project.coverImage && (
          <Link
            href={`/projects/${project.slug}`}
            className="block overflow-hidden border-b border-line bg-graphite"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </Link>
        )}

        <div className="p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-muted">
            <span className="font-mono text-lime-soft">{project.category}</span>
            <span className="font-mono">{project.year}</span>
          </div>

          <h3 className="mt-2.5 text-lg font-semibold leading-snug text-ink">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-lime-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.stack.slice(0, 6).map((tech) => (
              <li
                key={tech}
                className="rounded border border-line bg-graphite px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-3.5 text-xs">
        <Link
          href={`/projects/${project.slug}`}
          className="font-medium text-lime-accent transition-colors hover:text-lime-soft"
        >
          Read case study
        </Link>

        <div className="flex items-center gap-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-ink"
            >
              Source code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-ink"
            >
              Live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
