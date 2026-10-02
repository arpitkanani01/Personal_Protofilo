"use client";

import { useState, useMemo } from "react";
import { Project } from "@/types";
import { ProjectCard } from "@/components/ProjectCard";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectsDirectoryProps {
  initialProjects: Project[];
}

const categories = ["All", "Full Stack", "AI/ML", "Backend"];

export function ProjectsDirectory({
  initialProjects
}: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-3 shadow-soft md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap items-center gap-1 rounded-full bg-surface-2 p-1"
          role="tablist"
          aria-label="Project categories"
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
                    ? "bg-surface text-ink shadow-elevation-1"
                    : "text-faint hover:text-ink"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative md:w-72">
          <label htmlFor="project-search" className="sr-only">
            Search projects by keyword or tech stack
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            id="project-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tech, e.g. PyTorch"
            className="w-full rounded-xl border border-line bg-surface-2 py-2.5 pl-10 pr-9 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-accent focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-faint transition-colors hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="text-sm text-muted">
        Showing{" "}
        <span className="font-semibold tabular-nums text-ink">
          {filteredProjects.length}
        </span>{" "}
        of{" "}
        <span className="tabular-nums text-ink">
          {initialProjects.length}
        </span>{" "}
        projects
      </p>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-line-strong bg-surface p-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Search className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-ink">
            No projects match your filters
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Try a different keyword or reset the category filter to see
            everything.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-6 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-accent-ink"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
