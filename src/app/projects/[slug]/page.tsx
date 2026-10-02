import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Arpit Kanani`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-12 bg-white text-black">
      {/* Back Link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#71717a] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-[#e4e4e7] pb-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#71717a]">
          <span>{project.category}</span>
          <span>•</span>
          <span>{project.year}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-black">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-[#52525b] font-mono leading-relaxed">
          {project.subtitle}
        </p>

        {/* Links */}
        <div className="flex items-center gap-4 pt-2 text-xs font-mono">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-black text-white hover:bg-[#27272a] transition-colors inline-flex items-center gap-1 font-semibold"
            >
              <span>Live System</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-[#d4d4d8] text-black hover:border-black transition-colors inline-flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      {/* Metrics */}
      <section className="grid grid-cols-3 gap-6 border-b border-[#e4e4e7] pb-8">
        {project.metrics.map((metric, idx) => (
          <div key={idx}>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-black tabular-nums">
              {metric.value}
            </div>
            <div className="text-xs font-mono text-[#71717a] mt-0.5">
              {metric.label}
            </div>
          </div>
        ))}
      </section>

      {/* Overview & Problem / Solution */}
      <section className="space-y-8">
        <div>
          <h2 className="text-lg font-bold text-black mb-2">Overview</h2>
          <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
            {project.overview}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="border border-[#e4e4e7] p-5 bg-[#fafafa]">
            <h3 className="text-sm font-bold text-black mb-2 font-mono">The Problem</h3>
            <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="border border-[#e4e4e7] p-5 bg-[#fafafa]">
            <h3 className="text-sm font-bold text-black mb-2 font-mono">The Solution</h3>
            <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-t border-[#e4e4e7] pt-8">
        <h2 className="text-sm font-mono text-[#71717a] uppercase mb-3">Technologies Used</h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Pagination */}
      <nav aria-label="Adjacent Projects" className="border-t border-[#e4e4e7] pt-8 flex items-center justify-between text-xs font-mono">
        {prevProject ? (
          <Link href={`/projects/${prevProject.slug}`} className="text-[#71717a] hover:text-black">
            ← {prevProject.title}
          </Link>
        ) : <div />}

        {nextProject ? (
          <Link href={`/projects/${nextProject.slug}`} className="text-[#71717a] hover:text-black">
            {nextProject.title} →
          </Link>
        ) : <div />}
      </nav>
    </article>
  );
}
