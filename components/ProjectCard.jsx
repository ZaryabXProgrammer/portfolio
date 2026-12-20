import Image from "next/image";
import Link from "next/link";
import TechBadge from "./TechBadge";

export default function ProjectCard({ project }) {
  return (
    <article className="glass-panel glass-panel-hover group flex flex-col justify-between overflow-hidden rounded-xl">
      <div>
        {project.coverImage && (
          <Link
            href={`/projects/${project.slug}`}
            className="block overflow-hidden border-b border-line/70 bg-graphite"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                fill
                quality={92}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-contain p-2 brightness-[0.84] contrast-[1.03] saturate-[0.88] transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-[0.95] group-hover:saturate-100"
              />
              <div
                aria-hidden="true"
                className="theme-image-tint pointer-events-none absolute inset-0 group-hover:opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-graphite/20"
              />
            </div>
          </Link>
        )}

        <div className="p-7">
          <div className="flex items-center justify-between gap-3 text-xs text-muted">
            <span className="font-mono text-lime-soft">{project.category}</span>
            <span className="font-mono">{project.year}</span>
          </div>

          <h3 className="mt-3 text-xl font-semibold leading-snug text-ink">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-lime-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.stack.slice(0, 6).map((tech) => (
              <TechBadge key={tech} name={tech} size="sm" />
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-7 py-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="font-medium text-lime-accent transition-colors hover:text-lime-soft"
        >
          Read case study
          <span className="sr-only"> for {project.title}</span>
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
              <span className="sr-only"> for {project.title}</span>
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
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
