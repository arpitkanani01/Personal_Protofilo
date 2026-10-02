"use client";

import { useMemo, useState } from "react";
import { Project } from "@/types";
import { ProjectCard } from "@/components/ProjectCard";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectsDirectoryProps {
  initialProjects: Project[];
}

export function ProjectsDirectory({
  initialProjects
}: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  /* Derived from the data, so a tab can never filter everything away. */
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(initialProjects.map((p) => p.category)))],
    [initialProjects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return initialProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  const reset = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-3 shadow-soft md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-1 rounded-full bg-surface-2 p-1"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
                  isSelected
                    ? "bg-ink text-white shadow-chip"
                    : "text-faint hover:bg-canvas hover:text-accent-ink"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative md:w-72">
          <label htmlFor="project-search" className="sr-only">
            Search projects by keyword or technology
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            id="project-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stack, e.g. PyTorch"
            className="w-full rounded-full border border-line bg-surface-2 py-2 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-faint hover:border-line-strong hover:bg-surface focus:border-accent focus:bg-white"
          />
        </div>
      </div>

      {/* Count */}
      <div className="flex items-center justify-between px-1 font-mono text-xs text-faint">
        <span>
          Showing{" "}
          <span className="font-semibold text-ink tabular-nums">
            {filteredProjects.length}
          </span>{" "}
          of{" "}
          <span className="tabular-nums">{initialProjects.length}</span>{" "}
          projects
        </span>

        {(searchQuery || selectedCategory !== "All") && (
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer font-medium text-accent transition-colors hover:text-coral"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-line-strong bg-surface p-12 text-center">
          <h3 className="font-display text-lg font-semibold text-ink">
            Nothing matches that yet
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Try a different technology, or clear the filters to see everything.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-ink"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
