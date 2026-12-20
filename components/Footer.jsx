import { siteConfig } from "../data/portfolio";
import SecurityPosture from "./SecurityPosture";

export default function Footer() {
  return (
    <footer className="border-t border-line/80 bg-graphite/75 backdrop-blur-md">
      <div className="flex w-full flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16 xl:px-24">
        <div>
          <p className="font-medium text-ink">{siteConfig.name}</p>
          <p className="mt-0.5 text-xs text-muted">
            {siteConfig.location} · Academic &amp; Software Engineering Portfolio
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-ink"
          >
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          {siteConfig.linkedin && (
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
          )}
          <a
            href={siteConfig.cvPath}
            download={siteConfig.cvFilename}
            className="text-lime-soft transition-colors hover:text-lime-accent"
          >
            Download CV
          </a>
          <SecurityPosture />
        </div>
      </div>
    </footer>
  );
}
