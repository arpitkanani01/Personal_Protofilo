"use client";

import { useState, useMemo } from "react";
import { Project } from "@/types";
import { ProjectCard } from "@/components/ProjectCard";
import { Search } from "lucide-react";

interface ProjectsDirectoryProps {
  initialProjects: Project[];
}

export function ProjectsDirectory({ initialProjects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Full Stack", "AI/ML", "Backend & Systems"];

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
      {/* Controls Bar: Search & Category Filter */}
      <div className="border border-[#e4e4e7] bg-[#fafafa] p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Project Categories">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-black text-white font-semibold"
                    : "bg-[#f4f4f5] text-[#52525b] hover:text-black border border-[#e4e4e7]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Bar Input */}
        <div className="relative min-w-[260px]">
          <label htmlFor="project-search" className="sr-only">
            Search projects by keyword or tech stack
          </label>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717a]" />
          <input
            id="project-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stack (e.g. Next.js, PyTorch)..."
            className="w-full bg-white border border-[#d4d4d8] focus:border-black text-black text-xs font-mono pl-9 pr-3 py-2 placeholder:text-[#a1a1aa] outline-none transition-colors"
          />
        </div>
      </div>

      {/* Results Telemetry Count */}
      <div className="flex items-center justify-between text-xs font-mono text-[#71717a] px-1">
        <div>
          SHOWING: <span className="text-black font-bold tabular-nums">{filteredProjects.length}</span> OF{" "}
          <span className="text-black tabular-nums">{initialProjects.length}</span> PROJECTS
        </div>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-black hover:underline cursor-pointer font-medium"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="border border-[#e4e4e7] bg-[#fafafa] p-12 text-center space-y-3">
          <div className="text-sm font-mono text-black font-semibold">No projects found matching criteria</div>
          <p className="text-xs font-mono text-[#71717a]">
            Try adjusting your search query or selecting a different category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-4 py-2 bg-black text-white text-xs font-mono uppercase tracking-wider font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
