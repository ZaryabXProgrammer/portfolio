"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    return cat.includes("thesis");
  }
  if (filterId === "fullstack") {
    return (
      cat.includes("web3") || cat.includes("saas") || cat.includes("full-stack")
    );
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
          <h2 className="font-display text-4xl font-medium text-ink sm:text-5xl">
            Selected Projects
          </h2>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative cursor-pointer rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-btn-ink"
                      : "border border-line bg-charcoal/70 text-muted hover:border-muted/60 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md bg-lime-accent"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
