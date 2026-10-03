"use client";

import { AnimatedLines } from "@/components/ui/AnimatedLines";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Full-width page opener for inner pages: breadcrumb kicker, oversized
 * serif headline, optional lede. Inner pages share this silhouette so
 * navigation between them feels like turning to a new chapter.
 */
export function PageHeader({
  index,
  kicker,
  lines,
  lede
}: {
  index: string;
  kicker: string;
  lines: React.ReactNode[];
  lede?: React.ReactNode;
}) {
  return (
    <section className="pb-14 pt-32 sm:pb-20 sm:pt-44">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
        {index} / {kicker}
      </p>
      <AnimatedLines
        as="h1"
        lines={lines}
        delay={0.18}
        className="mt-7 font-display text-[clamp(2.9rem,8.5vw,6.5rem)] leading-[0.98] text-paper"
      />
      {lede ? (
        <Reveal delay={0.4}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            {lede}
          </p>
        </Reveal>
      ) : null}
    </section>
  );
}
