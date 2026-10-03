import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { MetricsBand } from "@/components/MetricsBand";
import { experience, personalInfo, stackGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: personalInfo.aboutShort
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <PageHeader
        index="01"
        kicker="About"
        lines={[
          "Resilient systems,",
          <Fragment key="accent">
            <em className="italic text-ember">refined</em> interfaces.
          </Fragment>
        ]}
        lede={personalInfo.bio}
      />

      {/* Profile */}
      <SectionHeader
        index="02"
        kicker="Profile"
        title={<>How I <em className="italic text-ember">work.</em></>}
        className="mt-6 sm:mt-10"
      />
      <div className="grid gap-10 pt-12 sm:grid-cols-12">
        <Reveal className="sm:col-span-7">
          <p className="text-xl leading-relaxed text-paper/90 sm:text-2xl sm:leading-relaxed">
            {personalInfo.aboutShort}
          </p>
        </Reveal>
        <Reveal delay={0.12} className="sm:col-span-5">
          <dl className="rounded-2xl border border-line bg-ink/60 p-7">
            {[
              { term: "Based in", detail: personalInfo.location },
              { term: "Role", detail: personalInfo.title },
              { term: "Status", detail: personalInfo.availabilityShort },
              { term: "Response", detail: personalInfo.responseTime }
            ].map((row) => (
              <div
                key={row.term}
                className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 last:border-0 last:pb-0 first:pt-0"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                  {row.term}
                </dt>
                <dd className="text-right text-sm text-paper">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Stack — a specimen sheet, not a badge wall */}
      <div className="mt-24 sm:mt-32">
        <SectionHeader
          index="03"
          kicker="Stack"
          title={<>The working <em className="italic text-ember">stack.</em></>}
          description="Grouped the way they actually get used — interface, engine, storage, intelligence, and the plumbing that ships it all."
        />
        <div className="pt-4">
          {stackGroups.map((group, groupIndex) => (
            <Reveal key={group.key} delay={groupIndex * 0.05}>
              <div className="grid gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-8 sm:py-10 last:border-b">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint sm:col-span-3">
                  {String(groupIndex + 1).padStart(2, "0")} · {group.label}
                </p>
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-xl font-light text-mist sm:col-span-9 sm:text-2xl">
                  {group.items.map((item, itemIndex) => (
                    <span key={item} className="flex items-baseline gap-3">
                      <span className="transition-colors duration-300 hover:text-ember">
                        {item}
                      </span>
                      {itemIndex < group.items.length - 1 && (
                        <span aria-hidden="true" className="text-sm text-faint/60">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mt-24 sm:mt-32">
        <SectionHeader
          index="04"
          kicker="Experience"
          title={<>Time in <em className="italic text-ember">production.</em></>}
        />
        <div className="pt-10">
          {experience.map((item, index) => (
            <Reveal key={item.period} delay={index * 0.08}>
              <div className="relative border-l border-line pb-12 pl-8 last:pb-2 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-ember"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
                  {item.period}
                </p>
                <h3 className="mt-3 font-display text-3xl text-paper sm:text-4xl">
                  {item.role}
                </h3>
                <p className="mt-1.5 font-mono text-xs tracking-[0.06em] text-mist">
                  {item.company} — {item.location}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24 sm:mt-32">
        <MetricsBand />
      </div>

      {/* Onward */}
      <Reveal className="mt-20 sm:mt-28">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <p className="font-display text-3xl text-paper sm:text-4xl">
            The work itself, <em className="italic text-ember">next.</em>
          </p>
          <Link
            href="/projects"
            data-cursor="invert"
            className="inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
          >
            View projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
