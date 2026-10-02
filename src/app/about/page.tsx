import Link from "next/link";
import { personalInfo, skills, experience } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "About Arpit Kanani: background, technical stack, and software development experience."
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
    <div className="relative overflow-hidden">
      <PageBackdrop height="700px" />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <PageHeader
          eyebrow="About"
          title="About me"
          description={personalInfo.title + " based in " + personalInfo.location + "."}
        />

        {/* Narrative */}
        <Reveal className="space-y-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Engineering reliable web applications{" "}
            <span className="text-gradient">and AI systems.</span>
          </h2>
          <p className="text-base leading-relaxed text-muted">
            {personalInfo.bio}
          </p>
          <p className="text-base leading-relaxed text-muted">
            {personalInfo.aboutShort}
          </p>
        </Reveal>

        {/* Technical stack */}
        <section className="mt-20">
          <SectionHeader
            eyebrow="Toolkit"
            title="Technical stack"
            description="The tools I reach for across the stack, from interface to inference."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.label} delay={index * 70}>
                <div className="card-quiet h-full rounded-2xl border border-line bg-surface p-6 shadow-soft">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                    {group.label}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-20">
          <SectionHeader
            eyebrow="Trajectory"
            title="Experience"
            description="Where I have been building, and what I shipped there."
          />

          <Reveal>
            <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-8">
            {experience.map((item) => (
              <li key={item.period} className="relative">
                <span
                  className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-canvas sm:-left-[39px]"
                  aria-hidden="true"
                />
                <div className="font-mono text-xs text-faint">{item.period}</div>
                <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink">
                  {item.role}
                </h3>
                <div className="mt-1 font-mono text-xs text-muted">
                  {item.company} · {item.location}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="mt-20 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line bg-surface p-8 shadow-soft sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Interested in working together?
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              I reply to every enquiry within 24 hours.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
