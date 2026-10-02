import Link from "next/link";
import { Project } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border border-[#e4e4e7] hover:border-black bg-white p-6 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between text-xs font-mono text-[#71717a] mb-2">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="text-xl font-bold text-black tracking-tight mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-[#52525b] leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-[#f4f4f5] text-[11px] font-mono text-black"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 pt-4 border-t border-[#e4e4e7] text-xs font-mono">
        <Link
          href={`/projects/${project.slug}`}
          className="text-black font-semibold hover:underline inline-flex items-center gap-1"
        >
          <span>Case Study</span>
          <span>→</span>
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#71717a] hover:text-black inline-flex items-center gap-0.5"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#71717a] hover:text-black inline-flex items-center gap-0.5"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </article>
  );
}
