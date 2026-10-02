import Link from "next/link";
import {
  personalInfo,
  statistics,
  projects,
  services,
  skills,
  faqs
} from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Reveal } from "@/components/Reveal";
import { TouchLink } from "@/components/TouchLink";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Sparkles
} from "lucide-react";

const marqueeItems = Array.from(
  new Set([
    ...skills.frontend,
    ...skills.backend,
    ...skills.databases,
    ...skills.aiml,
    ...skills.tools
  ])
);

const process = [
  { step: "01", title: "Scope", copy: "Goals, constraints, and what done looks like." },
  { step: "02", title: "Architect", copy: "Schema, API contracts, and stack decisions." },
  { step: "03", title: "Build", copy: "Short cycles with visible, reviewable progress." },
  { step: "04", title: "Ship", copy: "Performance pass, deploy, and handover." }
];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const showcase = featuredProjects[0];

  return (
    <div className="relative">
      {/* Grid + colour field behind the opening screen */}
      <PageBackdrop height="880px" />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 items-center gap-12 pb-16 pt-16 lg:grid-cols-12 lg:pt-24"
        >
          <div className="animate-rise lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted shadow-chip">
              <span className="h-1.5 w-1.5 rounded-full bg-coral animate-pulse" />
              {personalInfo.availability}
            </span>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[2.6rem] font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.2rem]"
            >
              Building software that{" "}
              <span className="text-gradient">works at scale.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              {personalInfo.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TouchLink href="/projects" className="btn-primary">
                <span className="relative z-10">View my work</span>
                <ArrowRight className="relative z-10 h-4 w-4" />
              </TouchLink>

              <TouchLink href="/contact" className="btn-ghost">
                <span className="relative z-10">Get in touch</span>
              </TouchLink>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6">
              {statistics.slice(0, 3).map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold tabular-nums text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Code panel */}
          <div className="animate-rise lg:col-span-6">
            <div className="rounded-3xl border border-black/5 bg-ink p-1.5 shadow-lift">
              <div className="rounded-[1.35rem] bg-[#1a1610]">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-2 font-mono text-[11px] text-white/45">
                    engineer.ts
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                    <Sparkles className="h-3 w-3" />
                    live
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

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Open to work
                  </span>
                  <span className="h-3 w-px bg-white/15" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    {personalInfo.location}
                  </span>
                  <span className="h-3 w-px bg-white/15" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Replies in 24h
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Technology marquee — spans the whole viewport, edge to edge */}
      <section
        aria-label="Technologies I work with"
        className="marquee-mask relative flex w-full overflow-hidden border-y border-line bg-surface/50 py-6"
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

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Featured work */}
        <section aria-labelledby="featured-work" className="pt-20">
          <Reveal>
            <SectionHeader
              eyebrow="Selected work"
              title="Systems that shipped"
              description="A few projects that made it to production and solved a real problem along the way."
              action={
                <TouchLink
                  href="/projects"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
                >
                  <span className="relative z-10">All projects</span>
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </TouchLink>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section aria-labelledby="capabilities" className="pt-20">
          <Reveal>
            <SectionHeader
              eyebrow="What I do"
              title="From architecture to production"
              description="Four disciplines, each with concrete deliverables rather than vague promises."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 80}>
                <div className="card-quiet flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft">
                  <span className="text-gradient font-display text-2xl font-bold">
                    {service.number}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-muted"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Process — performs itself as you scroll */}
        <section aria-labelledby="process" className="pt-20">
          <Reveal>
            <SectionHeader
              eyebrow="Process"
              title="How a project runs"
              description="Four stages that tick over as the work moves forward."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProcessSteps steps={process} />
            </div>

            <div className="lg:col-span-5">
              <div className="card-quiet rounded-2xl border border-line bg-surface p-6 shadow-soft lg:sticky lg:top-24">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                  What you get
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "A written scope before any code",
                    "Reviewable progress every few days",
                    "Performance and accessibility pass",
                    "Handover notes and a deploy you can repeat"
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <TouchLink
                  href="/contact"
                  className="btn-primary mt-6 w-full"
                >
                  <span className="relative z-10">Start a project</span>
                  <ArrowRight className="relative z-10 h-4 w-4" />
                </TouchLink>
              </div>
            </div>
          </div>
        </section>

        {/* Dark showcase band */}
        {showcase && (
          <Reveal className="pt-20">
            <section className="relative overflow-hidden rounded-3xl bg-ink px-8 py-12 sm:px-12">
              <div
                className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-28 right-8 h-72 w-72 rounded-full bg-accent/30 blur-3xl animate-float"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-32 left-4 h-72 w-72 rounded-full bg-coral/20 blur-3xl animate-float"
                aria-hidden="true"
              />

              <div className="relative grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    Case study
                  </span>
                  <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {showcase.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">
                    {showcase.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${showcase.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
                    >
                      <span>Read the case study</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={showcase.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 transition-colors duration-200 hover:border-white/40 hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
                    {showcase.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-gradient font-display text-2xl font-bold tabular-nums">
                          {metric.value}
                        </div>
                        <div className="mt-1.5 font-mono text-[10px] uppercase leading-tight tracking-[0.12em] text-white/45">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {showcase.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        )}

        {/* FAQ */}
        <section aria-labelledby="faq" className="pt-20">
          <Reveal>
            <SectionHeader
              eyebrow="FAQ"
              title="Before you write"
              description="The three things people usually ask first."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 80}>
                <div className="card-quiet h-full rounded-2xl border border-line bg-surface p-6 shadow-soft">
                  <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <Reveal className="py-20">
          <section className="relative overflow-hidden rounded-3xl border border-line bg-surface px-8 py-12 shadow-lift sm:px-12">
            <div
              className="pointer-events-none absolute -top-24 -right-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-coral/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Have a project in mind?
                </h2>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                  Tell me what you&apos;re building and I&apos;ll help you
                  scope, architect, and ship it.
                </p>
              </div>

              <TouchLink
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent"
              >
                <span className="relative z-10">Start a conversation</span>
                <ArrowUpRight className="relative z-10 h-4 w-4" />
              </TouchLink>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
