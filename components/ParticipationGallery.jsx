"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function ParticipationGallery({ items }) {
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveItem(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem]);

  if (!items || items.length === 0) return null;

  return (
    <div className="mt-12 border-t border-line/70 pt-8">
      <h3 className="text-sm font-semibold text-muted">
        Fellowships, Competitions &amp; Community Activities
      </h3>

      <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="glass-panel glass-panel-hover group/cert flex flex-col overflow-hidden rounded-xl"
          >
            {item.image && (
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`View full certificate for ${item.title}`}
                className="relative h-52 w-full cursor-pointer overflow-hidden border-b border-line/70 bg-graphite text-left sm:h-56"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  quality={92}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-2 brightness-[0.88] transition-all duration-300 group-hover/cert:scale-[1.03] group-hover/cert:brightness-100"
                />
                <div
                  aria-hidden="true"
                  className="theme-image-tint pointer-events-none absolute inset-0 group-hover/cert:opacity-20"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-lime-accent/40 bg-graphite/85 px-2.5 py-1 font-mono text-[11px] text-lime-soft opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/cert:opacity-100">
                  <svg
                    aria-hidden="true"
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                  <span>Expand</span>
                </span>
              </button>
            )}

            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-mono text-lime-soft/80">
                  {item.badge}
                </span>
                <span className="font-mono text-muted">{item.date}</span>
              </div>
              <h4 className="mt-1.5 text-base font-semibold text-ink">
                {item.title}
              </h4>
              <p className="mt-0.5 text-xs text-muted">{item.organizer}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.note}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Sleek Lightbox Modal rendered via portal above Navbar */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeItem && activeItem.image && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActiveItem(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-panel relative max-h-[90dvh] w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-line/80 px-5 py-3.5 sm:px-6">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink sm:text-base">
                        {activeItem.title}
                      </p>
                      <p className="truncate font-mono text-xs text-muted">
                        {activeItem.organizer} · {activeItem.date}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveItem(null)}
                      aria-label="Close certificate preview"
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-graphite/80 text-muted transition-colors hover:border-lime-accent/60 hover:text-lime-accent"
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
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className="relative flex max-h-[80vh] items-center justify-center bg-graphite/95 p-4 sm:p-6">
                    <Image
                      src={activeItem.image.src}
                      alt={activeItem.image.alt}
                      width={activeItem.image.width}
                      height={activeItem.image.height}
                      unoptimized
                      className="h-auto max-h-[72vh] w-auto rounded-lg object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
