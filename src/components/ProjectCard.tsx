import Link from "next/link";
import { Project } from "@/data/portfolio";
import { ArrowUpRight, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card-quiet group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
      {/* Flat black banner with the project name */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} case study`}
        className="flex h-32 flex-col justify-between bg-black p-5 transition-colors duration-300 hover:bg-[#1c1810]"
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
            {project.category}
          </span>
          <span className="font-mono text-[11px] font-medium text-white/50">
            {project.year}
          </span>
        </div>

        <span className="font-display text-2xl font-semibold tracking-tight text-white">
          {project.title}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
            {project.subtitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-faint">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-ink transition-colors hover:text-coral group-hover:text-accent"
          >
            <span>Case study</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 font-mono text-[11px] font-medium text-muted transition-colors hover:bg-accent-soft hover:text-accent-ink"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 font-mono text-[11px] font-medium text-muted transition-colors hover:bg-accent-soft hover:text-accent-ink"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
