"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";

const filters = [
  { id: "all", label: "All Projects" },
  { id: "security", label: "Security & ML" },
  { id: "thesis", label: "Academic Thesis" },
  { id: "fullstack", label: "Full-Stack & Web3" },
];

function matchesFilter(project, filterId) {
  if (filterId === "all") return true;
  const cat = project.category.toLowerCase();
  if (filterId === "security") {
    return cat.includes("security") || cat.includes("ml");
  }
  if (filterId === "thesis") {
    return cat.includes("thesis") || cat.includes("academic");
  }
  if (filterId === "fullstack") {
    return cat.includes("web3") || cat.includes("saas") || cat.includes("full-stack");
  }
  return true;
}

export default function ProjectsSection({ projects }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section id="projects" className="scroll-mt-20 border-b border-line/80">
      <div className="w-full px-6 py-20 sm:px-10 md:py-28 lg:px-16 xl:px-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wide text-lime-accent">
              Engineering &amp; Security Work
            </p>
            <h2 className="font-display mt-2 text-4xl font-medium text-ink sm:text-5xl">
              Selected Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(f.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-lime-accent text-graphite shadow-[0_0_24px_rgba(183,243,74,0.25)]"
                      : "border border-line bg-charcoal/70 text-muted hover:border-muted/60 hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
