"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { AbstractVisual } from "@/components/visual/AbstractVisual";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Project index: category filters with an animated product-card grid —
 * two cards per row on desktop and tablet, one on mobile. Each card
 * carries the generated artwork on top, then title, tagline, short
 * description, tech tags and the key metrics as highlights. Hovering
 * lifts the card and arms the cursor's centred "View" lens.
 */
export function ProjectsIndex({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((project) => project.category === active),
    [active, projects]
  );

  return (
    <div>
      {/* Filters */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              data-cursor="link"
              className={cn(
                "relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300",
                isActive
                  ? "border-paper text-void"
                  : "border-line text-mist hover:border-line-strong hover:text-paper"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-paper"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
        <p className="ml-auto font-mono text-[11px] tracking-[0.16em] text-faint" aria-live="polite">
          ({String(filtered.length).padStart(2, "0")})
        </p>
      </div>

      {/* Card grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 border-b border-line pb-16 sm:gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="h-full"
            >
              <Link
                href={`/projects/${project.slug}`}
                data-cursor="view"
                data-cursor-label="View"
                aria-label={`${project.title} — ${project.subtitle}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink/50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:bg-ink"
              >
                {/* Artwork */}
                <div className="relative h-52 shrink-0 overflow-hidden border-b border-line sm:h-60">
                  <AbstractVisual
                    seed={project.slug}
                    className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-line bg-void/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist backdrop-blur-sm">
                    {project.category} · {project.year}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h2 className="font-display text-3xl leading-tight text-paper sm:text-4xl">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-mist">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mist">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line px-2 py-1 font-mono text-[10px] tracking-[0.04em] text-mist"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key highlights */}
                  <div className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-5">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-xl leading-tight text-paper sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
