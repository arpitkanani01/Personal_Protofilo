"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { legalLinks } from "@/data/portfolio";

/**
 * The footer's legal links. A client component only so the link for the
 * page you are currently reading can be marked with aria-current="page" —
 * everything else is plain server-rendered anchors.
 */
export function LegalNav() {
  // Trailing slash normalised: with `trailingSlash: true` the client URL is
  // "/privacy/" while the href is "/privacy", so a strict comparison would
  // never mark the current page. usePathname already strips basePath, so
  // these two line up on every deployment target.
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  return (
    <nav
      aria-label="Legal and policies"
      className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-7 sm:px-8"
    >
      {legalLinks.map((link) => {
        const current = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={
              current
                ? "font-mono text-[10px] uppercase tracking-[0.16em] text-paper"
                : "link-line font-mono text-[10px] uppercase tracking-[0.16em] text-faint transition-colors hover:text-paper"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
