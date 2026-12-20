import Image from "next/image";
import Link from "next/link";
import TechBadge from "./TechBadge";

function ProjectPlaceholderVisual({ project }) {
  const slug = project.slug;

  let motif;
  let specLine = project.category;

  if (slug.includes("scanner")) {
    specLine = "PASSIVE + ACTIVE OWASP VERIFICATION";
    motif = (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 110"
        fill="none"
        className="h-24 w-48 text-lime-accent/70 transition-transform duration-500 group-hover:scale-105"
      >
        <rect x="20" y="18" width="200" height="74" rx="8" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
        <line x1="20" y1="36" x2="220" y2="36" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="34" cy="27" r="2.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="44" cy="27" r="2.5" fill="currentColor" fillOpacity="0.35" />
        <circle cx="54" cy="27" r="2.5" fill="currentColor" fillOpacity="0.2" />
        <path d="M120 46l18 7v11c0 11-7.5 18-18 22-10.5-4-18-11-18-22V53l18-7Z" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.08" />
        <path d="M113 64l5 5 10-11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="36" y1="54" x2="86" y2="54" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="36" y1="66" x2="74" y2="66" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="154" y1="54" x2="204" y2="54" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="154" y1="66" x2="192" y2="66" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  } else if (slug.includes("intrusion")) {
    specLine = "UNSW-NB15 · 9 ATTACK CLASSES";
    motif = (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 110"
        fill="none"
        className="h-24 w-48 text-lime-accent/75 transition-transform duration-500 group-hover:scale-105"
      >
        <line x1="24" y1="88" x2="216" y2="88" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="34" y="56" width="16" height="32" rx="2" fill="currentColor" fillOpacity="0.22" />
        <rect x="62" y="34" width="16" height="54" rx="2" fill="currentColor" fillOpacity="0.35" />
        <rect x="90" y="64" width="16" height="24" rx="2" fill="currentColor" fillOpacity="0.18" />
        <rect x="118" y="24" width="16" height="64" rx="2" fill="currentColor" fillOpacity="0.65" />
        <rect x="146" y="48" width="16" height="40" rx="2" fill="currentColor" fillOpacity="0.32" />
        <rect x="174" y="40" width="16" height="48" rx="2" fill="currentColor" fillOpacity="0.45" />
        <path d="M42 52 L70 30 L98 60 L126 20 L154 44 L182 36" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="126" cy="20" r="3.5" fill="currentColor" />
      </svg>
    );
  } else {
    specLine = "AI EXTRACTION · PLAID · STRIPE";
    motif = (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 110"
        fill="none"
        className="h-24 w-48 text-lime-accent/70 transition-transform duration-500 group-hover:scale-105"
      >
        <rect x="26" y="24" width="56" height="62" rx="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.3" />
        <line x1="36" y1="42" x2="72" y2="42" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="36" y1="54" x2="64" y2="54" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="36" y1="66" x2="68" y2="66" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M88 55h24" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="116" y="34" width="42" height="42" rx="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
        <path d="M128 55h18M137 46v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M164 55h22" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="190" y="30" width="28" height="50" rx="6" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.3" />
        <circle cx="204" cy="55" r="5" fill="currentColor" fillOpacity="0.5" />
      </svg>
    );
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="relative block overflow-hidden border-b border-line/70 bg-graphite"
    >
      <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden p-6">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div
          aria-hidden="true"
          className="theme-image-tint pointer-events-none absolute inset-0 group-hover:opacity-60"
        />
        <div className="relative z-10 flex flex-col items-center">
          {motif}
          <span className="mt-2 font-mono text-[10px] tracking-wider text-lime-soft/80">
            {specLine}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className="glass-panel glass-panel-hover group flex w-full flex-col justify-between overflow-hidden rounded-xl">
      <div>
        {project.coverImage ? (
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
        ) : (
          <ProjectPlaceholderVisual project={project} />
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
