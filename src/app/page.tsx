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
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";

const marqueeItems = Array.from(
  new Set([
    ...skills.frontend,
    ...skills.backend,
    ...skills.databases,
    ...skills.aiml,
    ...skills.tools
  ])
);

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="relative overflow-hidden">
      {/* Decorative gradients behind the whole page */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-coral/20 blur-3xl animate-float"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-8 sm:pt-20">
        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          <div className="animate-rise lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-faint shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              {personalInfo.availability}
            </span>

            <h1
              id="hero-title"
              className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-6xl md:text-7xl"
            >
              Building software that{" "}
              <span className="text-gradient">works at scale.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              {personalInfo.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
              >
                <span>View my work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-line-strong"
              >
                Get in touch
              </Link>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Code panel */}
          <div className="animate-rise lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-ink shadow-lift">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-2 font-mono text-[11px] text-white/45">
                  engineer.ts
                </span>
              </div>

              <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-relaxed text-white/85">
                <code>
                  <span className="text-indigo-300">const</span> engineer{" "}
                  <span className="text-white/45">=</span> {"{"}
                  {"\n"} name<span className="text-white/45">:</span>{" "}
                  <span className="text-coral">'Arpit Kanani'</span>
                  <span className="text-white/45">,</span>
                  {"\n"} focus<span className="text-white/45">:</span>{" "}
                  <span className="text-coral">'distributed systems'</span>
                  <span className="text-white/45">,</span>
                  {"\n"} stack<span className="text-white/45">:</span>{" "}
                  <span className="text-coral">'full-stack + ai/ml'</span>
                  <span className="text-white/45">,</span>
                  {"\n"} location<span className="text-white/45">:</span>{" "}
                  <span className="text-coral">'Morbi, India'</span>
                  <span className="text-white/45">,</span>
                  {"\n"} ships<span className="text-white/45">:</span>{" "}
                  <span className="text-coral">'production-ready'</span>
                  {"\n"}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* Technology marquee */}
        <section
          aria-label="Technologies I work with"
          className="marquee-mask mt-16 flex overflow-hidden border-y border-line py-5"
        >
          <div className="flex w-max animate-marquee items-center">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-sm text-faint"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-line-strong" />
              </span>
            ))}
          </div>
        </section>

        {/* Statistics */}
        <section aria-label="Statistics" className="mt-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {statistics.map((stat) => (
              <div key={stat.label}>
                <div className="text-gradient font-display text-4xl font-bold tabular-nums sm:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured work */}
        <section aria-labelledby="featured-work" className="mt-24">
          <SectionHeader
            eyebrow="Selected work"
            title="Systems that shipped"
            description="A few projects that made it to production and solved a real problem along the way."
            action={
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-ink"
              >
                <span>See all projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* Services */}
        <section aria-labelledby="what-i-do" className="mt-24">
          <SectionHeader
            eyebrow="What I do"
            title="From architecture to production"
            description="Four ways I help teams ship software that holds up in the real world."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.number}
                className="card-quiet rounded-2xl border border-line bg-surface p-6 shadow-soft"
              >
                <span className="text-gradient font-display text-3xl font-bold">
                  {service.number}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative mt-24 overflow-hidden rounded-3xl bg-ink px-8 py-12 sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 bg-dots-dark opacity-50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
                Tell me what you&apos;re building and I&apos;ll help you scope,
                architect, and ship it.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
