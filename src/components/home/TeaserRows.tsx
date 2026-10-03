"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TEASERS = [
  {
    index: "01",
    title: "About",
    blurb: "The engineer behind the work — stack, timeline and approach.",
    href: "/about",
    label: "Open"
  },
  {
    index: "02",
    title: "Projects",
    blurb: "Systems that shipped: logistics, agents, queues and vision.",
    href: "/projects",
    label: "View"
  },
  {
    index: "03",
    title: "Services",
    blurb: "Full-stack builds, AI/ML integration, APIs and performance.",
    href: "/services",
    label: "Open"
  },
  {
    index: "04",
    title: "Contact",
    blurb: "Tell me what you're building — I reply within 24 hours.",
    href: "/contact",
    label: "Say hi"
  }
];

/**
 * Editorial index rows — the home page's table of contents. Hovering
 * sweeps a quiet surface in, leans the title into italics and arms the
 * arrow; the cursor grows a lens that names the action.
 */
export function TeaserRows() {
  return (
    <nav aria-label="Site sections" className="border-b border-line">
      {TEASERS.map((teaser) => (
        <Link
          key={teaser.href}
          href={teaser.href}
          data-cursor="view"
          data-cursor-label={teaser.label}
          className="group relative block border-t border-line"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-ink-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
          />
          <span className="relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-8 sm:grid-cols-[4rem_1fr_auto] sm:gap-8 sm:py-10">
            <span className="font-mono text-[11px] tracking-[0.2em] text-faint">
              {teaser.index}
            </span>
            <span>
              <span className="block font-display text-4xl leading-none text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:italic sm:text-6xl">
                {teaser.title}
              </span>
              <span className="mt-3 block max-w-md text-sm leading-relaxed text-mist">
                {teaser.blurb}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-mist transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-paper group-hover:bg-paper group-hover:text-void sm:h-12 sm:w-12"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
