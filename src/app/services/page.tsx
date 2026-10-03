import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessFlow } from "@/components/ProcessFlow";
import { services } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full stack web development, AI/ML and agent integration, backend & API architecture, and performance optimisation — from scope to deployment."
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <PageHeader
        index="03"
        kicker="Services"
        lines={[
          "Ways we can",
          <Fragment key="accent">
            <em className="italic text-ember">build</em> together.
          </Fragment>
        ]}
        lede="Four disciplines, each with concrete deliverables rather than vague promises. One person, end to end — no hand-off gaps."
      />

      {/* Services */}
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        {services.map((service, index) => (
          <Reveal key={service.number} delay={(index % 2) * 0.08}>
            <article
              data-cursor="link"
              className="group flex h-full flex-col rounded-3xl border border-line bg-ink/50 p-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:bg-ink sm:p-10"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm tracking-[0.14em] text-faint transition-colors duration-500 group-hover:text-ember">
                  {service.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-line-strong transition-colors duration-500 group-hover:bg-ember"
                />
              </div>
              <h2 className="mt-8 font-display text-3xl leading-tight text-paper sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-mist">
                {service.description}
              </p>
              <ul className="mt-8 space-y-2.5 border-t border-line pt-6">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-baseline gap-3 font-mono text-[12px] tracking-[0.02em] text-mist"
                  >
                    <span aria-hidden="true" className="text-ember">+</span>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Process */}
      <div className="mt-24 sm:mt-32">
        <SectionHeader
          index="04"
          kicker="Process"
          title={<>How work <em className="italic text-ember">runs.</em></>}
          description="The same four stages on every engagement — you always know where things stand and what happens next."
        />
        <ProcessFlow />
      </div>

      {/* CTA */}
      <Reveal className="mt-24 sm:mt-32">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <p className="font-display text-3xl text-paper sm:text-4xl">
            Start with a <em className="italic text-ember">scope.</em>
          </p>
          <Link
            href="/contact"
            data-cursor="invert"
            className="inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
