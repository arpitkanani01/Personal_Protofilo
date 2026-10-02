import Link from "next/link";
import { services, faqs } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Gauge,
  Server
} from "lucide-react";

export const metadata = {
  title: "Services | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "Web development, AI/ML integration, and backend engineering services."
};

const serviceIcons = [Code2, Bot, Server, Gauge];

/* A real sequence, so the numbering earns its place. */
const workProcess = [
  {
    step: "01",
    title: "Discovery",
    desc: "Understanding requirements, constraints, and project scope."
  },
  {
    step: "02",
    title: "Architecture",
    desc: "Designing schemas, API contracts, and the technology stack."
  },
  {
    step: "03",
    title: "Development",
    desc: "Fast, clean implementation with regular progress updates."
  },
  {
    step: "04",
    title: "Deployment",
    desc: "Testing, performance tuning, and a production launch."
  }
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
      <PageHeader
        eyebrow="Services"
        title="Engineering that ships."
        description="Service modules for startups, agencies, and businesses — from first idea to production."
      />

      {/* Services */}
      <section className="mt-6">
        <SectionHeader
          title="What I offer"
          description="Pick a single capability or hand me the whole build."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <div
                key={service.title}
                className="card-quiet flex flex-col justify-between rounded-2xl border border-line bg-surface p-7"
              >
                <div>
                  <Icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2 className="mt-4 text-xl font-semibold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[15px] text-muted"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-line pt-5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-accent"
                  >
                    <span>Inquire about this</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="mt-20">
        <SectionHeader
          title="How it works"
          description="A calm, predictable path from concept to production."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {workProcess.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <div className="font-mono text-[13px] font-semibold text-accent">
                {item.step}
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-20">
        <SectionHeader eyebrow="FAQ" title="Common questions" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="text-[15px] font-semibold text-ink">
                {faq.question}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing action */}
      <section className="mt-20 overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white sm:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Need something built?
            </h2>
            <p className="mt-2 text-[17px] text-white/70">
              Let&apos;s talk through your requirements and find the right
              scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
