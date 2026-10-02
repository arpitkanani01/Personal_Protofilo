import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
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
    <article className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-accent/15 blur-3xl animate-float"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 pb-16 sm:px-8">
        <div className="pt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to projects</span>
          </Link>
        </div>

        {/* Flat black cover with the project name */}
        <header className="mt-6 flex h-44 flex-col justify-between rounded-3xl bg-black p-7 shadow-lift">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
              {project.category}
            </span>
            <span className="font-mono text-[11px] font-medium text-white/50">
              {project.year}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
        </header>

        <p className="mt-6 text-lg leading-relaxed text-muted">
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
            >
              <span>Live system</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-line-strong"
          >
            <Github className="h-4 w-4" />
            <span>Source</span>
          </a>
        </div>

        {/* Metrics */}
        <section className="mt-12 grid grid-cols-3 gap-6 border-y border-line py-8">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="text-gradient font-display text-2xl font-bold tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-xs text-muted sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </section>

        {/* Overview */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
            Overview
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {project.overview}
          </p>
        </section>

        {/* Problem / solution */}
        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-warm p-6">
            <h3 className="font-display text-base font-semibold tracking-tight text-ink">
              The problem
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-accent-soft p-6">
            <h3 className="font-display text-base font-semibold tracking-tight text-accent-ink">
              The solution
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-accent-ink/80">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Stack */}
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
            Built with
          </h2>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Adjacent projects */}
        <nav
          aria-label="Adjacent projects"
          className="mt-12 flex items-center justify-between border-t border-line pt-8 font-mono text-xs"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="text-faint transition-colors hover:text-ink"
            >
              ← {prevProject.title}
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="text-faint transition-colors hover:text-ink"
            >
              {nextProject.title} →
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
