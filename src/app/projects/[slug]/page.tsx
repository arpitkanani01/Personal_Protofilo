import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Arpit Kanani`,
    description: project.description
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
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <article className="mx-auto max-w-4xl px-5 py-6 sm:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to projects</span>
      </Link>

      {/* Header card */}
      <header className="relative mt-6 overflow-hidden rounded-[2rem] bg-black p-8 sm:p-12">
        <div className="relative">
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-white/70">
            <span className="rounded-full bg-white/10 px-2.5 py-1">
              {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/70 sm:text-lg">
            {project.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
              >
                <span>Live system</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Github className="h-4 w-4" />
              <span>Source code</span>
            </a>
          </div>
        </div>
      </header>

      {/* Metrics */}
      <section className="mt-8 grid grid-cols-3 gap-4">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-line bg-surface p-5 text-center shadow-soft"
          >
            <div className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-muted">{metric.label}</div>
          </div>
        ))}
      </section>

      {/* Overview */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Overview
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.overview}
        </p>
      </section>

      {/* Problem / Solution */}
      <section className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="h-2 w-2 rounded-full bg-faint" />
            The problem
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="h-2 w-2 rounded-full bg-accent" />
            The solution
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Tech */}
      <section className="mt-14">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
          Technologies used
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted shadow-soft"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Pagination */}
      <nav
        aria-label="Adjacent projects"
        className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="card-quiet group rounded-2xl border border-line bg-surface p-5"
          >
            <span className="text-xs text-faint">← Previous</span>
            <span className="mt-1 block font-display text-base font-semibold text-ink transition-colors group-hover:text-accent">
              {prevProject.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="card-quiet group rounded-2xl border border-line bg-surface p-5 text-right"
          >
            <span className="text-xs text-faint">Next →</span>
            <span className="mt-1 block font-display text-base font-semibold text-ink transition-colors group-hover:text-accent">
              {nextProject.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
