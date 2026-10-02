import Link from "next/link";
import { personalInfo, skills, experience } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "About Arpit Kanani: background, technical stack, and experience."
};

const skillGroups = [
  { label: "Frontend", items: skills.frontend },
  { label: "Backend & APIs", items: skills.backend },
  { label: "Databases", items: skills.databases },
  { label: "AI / ML & Agents", items: skills.aiml },
  { label: "Tools & DevOps", items: skills.tools }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
      <PageHeader
        eyebrow="About"
        title="Engineering reliable web applications and AI systems."
        description="Background, technical skills, and software development experience."
      />

      {/* Bio */}
      <section className="space-y-5">
        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {personalInfo.bio}
        </p>
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          {personalInfo.aboutShort}
        </p>
      </section>

      {/* Stack */}
      <section className="mt-20">
        <SectionHeader
          eyebrow="Toolbox"
          title="Technical stack"
          description="The languages, frameworks and tools I reach for every day."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="card-quiet rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-20">
        <SectionHeader
          eyebrow="Journey"
          title="Experience"
          description="Where I've been building and what I've shipped."
        />

        <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-line">
          {experience.map((exp) => (
            <div key={exp.role + exp.period} className="relative pl-8">
              <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-4 border-canvas bg-accent" />
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
                <span className="font-mono text-xs font-medium text-accent">
                  {exp.period}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {exp.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {exp.company} · {exp.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-surface p-8 shadow-soft sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">
            Interested in collaborating?
          </h2>
          <p className="mt-1 text-sm text-muted">
            I&apos;m open to freelance work and full-time roles.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
        >
          <span>Get in touch</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </section>
    </div>
  );
}
