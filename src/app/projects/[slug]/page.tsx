import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AbstractVisual } from "@/components/visual/AbstractVisual";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/portfolio";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.description,
      type: "article"
    }
  };
}

export default async function ProjectPage({
  params
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  const chapters = [
    { label: "Overview", copy: project.overview },
    { label: "Problem", copy: project.problem },
    { label: "Solution", copy: project.solution }
  ];

  return (
    <article className="mx-auto w-full max-w-[1200px] px-5 pb-10 sm:px-8">
      <Link
        href="/projects"
        data-cursor="link"
        className="mt-28 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-faint transition-colors hover:text-paper sm:mt-32"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All projects
      </Link>

      <header className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.8rem,7.5vw,5.5rem)] leading-[0.98] text-paper">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
          {project.description}
        </p>
      </header>

      {/* Generated hero artwork — unique to this project, no stock imagery */}
      <Reveal className="mt-12">
        <div className="relative h-[280px] overflow-hidden rounded-2xl border border-line bg-ink-2 sm:h-[440px]">
          <AbstractVisual seed={project.slug} className="h-full w-full" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_50%_120%,rgba(11,10,9,0.5),transparent_60%)]"
          />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-14 sm:grid-cols-12 sm:gap-10">
        {/* Narrative */}
        <div className="sm:col-span-7">
          {chapters.map((chapter, chapterIndex) => (
            <Reveal key={chapter.label} delay={chapterIndex * 0.06}>
              <section className="border-t border-line py-8 first:pt-0 first:border-t-0">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                  {String(chapterIndex + 1).padStart(2, "0")} · {chapter.label}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-paper/90">
                  {chapter.copy}
                </p>
              </section>
            </Reveal>
          ))}

          <Reveal>
            <div className="grid grid-cols-3 divide-x divide-line border-y border-line">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="px-4 py-6 first:pl-0 sm:px-6">
                  <p className="font-display text-2xl leading-tight text-paper sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-faint sm:text-[10px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Fact sheet */}
        <aside className="sm:col-span-5">
          <div className="space-y-6 sm:sticky sm:top-28">
            <Reveal>
              <div className="rounded-2xl border border-line bg-ink/60 p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                  Stack
                </p>
                <ul className="mt-4">
                  {project.techStack.map((tech, techIndex) => (
                    <li
                      key={tech}
                      className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-0 last:pb-0"
                    >
                      <span className="text-sm text-paper">{tech}</span>
                      <span className="font-mono text-[10px] text-faint">
                        {String(techIndex + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex flex-col gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="brand"
                  data-cursor-brand="github"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-paper py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper"
                  >
                    Live walkthrough
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
        </aside>
      </div>

      {/* Next project */}
      <Reveal className="mt-24">
        <Link
          href={`/projects/${next.slug}`}
          data-cursor="view"
          data-cursor-label="Next"
          className="group block border-t border-line pt-10"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
            Next project
          </p>
          <p className="mt-4 flex items-center justify-between gap-6 font-display text-4xl text-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:italic sm:text-6xl">
            {next.title}
            <ArrowUpRight
              aria-hidden="true"
              className="h-8 w-8 shrink-0 text-faint transition-all duration-500 group-hover:rotate-45 group-hover:text-ember sm:h-10 sm:w-10"
            />
          </p>
        </Link>
      </Reveal>
    </article>
  );
}
