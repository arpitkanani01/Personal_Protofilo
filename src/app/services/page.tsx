import Link from "next/link";
import { services, faqs } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

export const metadata = {
  title: "Services | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "Web development, AI/ML integration, and backend engineering services."
};

const workProcess = [
  {
    step: "01",
    title: "Discovery",
    desc: "Understanding requirements, constraints, and the shape of the problem."
  },
  {
    step: "02",
    title: "Architecture",
    desc: "Designing schemas, API contracts, and the technology stack."
  },
  {
    step: "03",
    title: "Development",
    desc: "Clean implementation with regular, visible progress."
  },
  {
    step: "04",
    title: "Deployment",
    desc: "Testing, performance work, and a production launch."
  }
];

export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden">
      <PageBackdrop height="680px" />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Services"
          title="Services"
          description="Engineering services for startups, agencies, and product teams."
        />

        {/* Service modules */}
        <section>
          <Reveal>
            <SectionHeader
              eyebrow="Capabilities"
              title="What I offer"
              description="Four disciplines, each with concrete deliverables rather than vague promises."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 80}>
                <div className="card-quiet flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-7 shadow-soft">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-gradient font-display text-3xl font-bold">
                        {service.number}
                      </span>
                      <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                        module
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-muted"
                        >
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft">
                            <Check className="h-3 w-3 text-accent-ink" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-line pt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-ink"
                    >
                      <span>Enquire about this</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="pt-20">
          <Reveal>
            <SectionHeader
              eyebrow="Process"
              title="From concept to production"
              description="Four stages, so you always know where a project stands."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workProcess.map((phase, index) => (
              <Reveal key={phase.step} delay={index * 70}>
                <div className="h-full rounded-2xl border border-line bg-warm p-6">
                  <div className="font-mono text-xs font-semibold text-accent-ink">
                    {phase.step}
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-ink">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {phase.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-20">
          <Reveal>
            <SectionHeader eyebrow="FAQ" title="Common questions" />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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

        {/* CTA */}
        <Reveal className="pt-20">
          <section className="relative overflow-hidden rounded-3xl bg-ink px-8 py-12 sm:px-12">
            <div
              className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  Need something built?
                </h2>
                <p className="mt-2 text-sm text-white/60">
                  Tell me about the requirements and I&apos;ll come back with a
                  plan.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
