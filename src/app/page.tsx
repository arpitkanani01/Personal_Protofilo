import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TeaserRows } from "@/components/home/TeaserRows";
import { MetricsBand } from "@/components/MetricsBand";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { marqueeTech } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "Arpit Kanani builds fast, scalable web applications and intelligent systems — full-stack platforms, AI/ML integrations and resilient backend architecture."
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Stack marquee — screen-reader text carries the same list */}
      <p className="sr-only">
        Technologies I work with: {marqueeTech.join(", ")}.
      </p>
      <Marquee items={marqueeTech} />

      <div className="mt-16 sm:mt-24">
        <MetricsBand />
      </div>

      {/* Table of contents */}
      <section aria-label="Explore the site" className="mx-auto w-full max-w-[1200px] px-5 pt-20 sm:px-8 sm:pt-28">
        <Reveal>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
            (01–04) — Where to next
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <TeaserRows />
        </Reveal>
      </section>
    </>
  );
}
