import Link from "next/link";
import {
  personalInfo,
  statistics,
  projects,
  services,
  skills
} from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ArrowRight,
  Bot,
  Code2,
  Gauge,
  Github,
  Server
} from "lucide-react";

const toolkit = Array.from(
  new Set([
    ...skills.frontend,
    ...skills.backend,
    ...skills.aiml,
    ...skills.databases,
    ...skills.tools
  ])
);

/* Icons share one visual language and one weight, matching adjacent text. */
const serviceIcons = [Code2, Bot, Server, Gauge];

const codeLines: { indent: number; tokens: [string, string][] }[] = [
  { indent: 0, tokens: [["const ", "kw"], ["engineer", "id"], [" = ", "punc"], ["{", "punc"]] },
  { indent: 1, tokens: [["name", "key"], [": ", "punc"], ["'Arpit Kanani'", "str"], [",", "punc"]] },
  { indent: 1, tokens: [["focus", "key"], [": ", "punc"], ["'distributed systems'", "str"], [",", "punc"]] },
  { indent: 1, tokens: [["stack", "key"], [": ", "punc"], ["'full-stack + ai/ml'", "str"], [",", "punc"]] },
  { indent: 1, tokens: [["location", "key"], [": ", "punc"], ["'Morbi, India'", "str"], [",", "punc"]] },
  { indent: 1, tokens: [["ships", "key"], [": ", "punc"], ["'production-ready'", "str"], ["", "punc"]] },
  { indent: 0, tokens: [["};", "punc"]] }
];

/* One accent hue for code, one neutral for values. */
const tokenColor: Record<string, string> = {
  kw: "text-[#7cb7ff]",
  id: "text-[#7cb7ff]",
  key: "text-[#c7c7cc]",
  str: "text-[#7cb7ff]",
  punc: "text-[#6e6e73]"
};

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <div>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {personalInfo.availability}
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[3.4rem]">
              Building software that works at scale.
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              {personalInfo.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
              >
                <span>View my work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full px-5 py-3 text-[15px] font-medium text-accent transition-colors duration-200 hover:bg-accent-soft"
              >
                Get in touch
              </Link>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* A look at how I actually work, in the language of the job. */}
          <div className="animate-rise overflow-hidden rounded-2xl bg-[#1d1d1f] shadow-lift [animation-delay:90ms]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-2 font-mono text-xs text-white/40">
                engineer.ts
              </span>
            </div>

            <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7">
              <code>
                {codeLines.map((line, index) => (
                  <div
                    key={index}
                    style={{ paddingLeft: `${line.indent * 20}px` }}
                  >
                    {line.tokens.map(([text, kind], tokenIndex) => (
                      <span key={tokenIndex} className={tokenColor[kind]}>
                        {text}
                      </span>
                    ))}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* At a glance — metadata, not a hero of big numbers                */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface py-14">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">
              At a glance
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5">
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[13px] text-faint">{stat.label}</dt>
                  <dd className="mt-0.5 text-lg font-semibold tabular-nums text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">
              Tools I reach for
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {toolkit.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-surface-2 px-3 py-1 text-[13px] text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Selected work                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              title="Selected work"
              description="A few systems that shipped to production and solved a real problem."
              className="mb-0"
            />
            <Link
              href="/projects"
              className="group mb-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent"
            >
              <span>See all projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Services                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            title="What I do"
            description="From architecture through to production, I cover the whole build."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Code2;
              return (
                <div
                  key={service.title}
                  className="card-quiet rounded-2xl border border-line bg-surface p-6"
                >
                  <Icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-[17px] font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Closing call to action                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-5 pb-4 sm:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#1d1d1f] px-8 py-14 sm:px-14">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Have a project in mind?
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-white/70">
                Tell me what you&apos;re building and I&apos;ll help you scope,
                architect, and ship it.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
            >
              <span>Start a conversation</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
