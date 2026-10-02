"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navigationLinks } from "@/data/portfolio";
import { Menu, X, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [firstName, ...surnameParts] = personalInfo.name.split(" ");
  const surname = surnameParts.join(" ");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-5xl">
        <div className="glass flex h-14 items-center justify-between rounded-2xl border border-line pl-3 pr-2 sm:h-15 sm:pl-4 sm:pr-2.5">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label={`${personalInfo.name} — Home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-[11px] font-bold text-white">
              {personalInfo.monogram}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm tracking-tight text-ink">
                <span className="font-semibold">{firstName}</span>{" "}
                <span className="font-normal text-faint">{surname}</span>
              </span>
              <span className="text-[11px] text-faint">
                {personalInfo.title}
              </span>
            </span>
          </Link>

          {/* Segmented control: a familiar, obvious set of boxes to navigate. */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center rounded-full bg-surface-2 p-1 md:flex"
          >
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                    active
                      ? "bg-surface text-ink shadow-elevation-1"
                      : "text-faint hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary action — the one place the accent appears in the bar. */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink md:inline-flex"
            >
              <span>Get in touch</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="mt-2 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-lift md:hidden">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors",
                    active
                      ? "bg-accent-soft font-semibold text-accent-ink"
                      : "text-ink hover:bg-surface-2"
                  )}
                >
                  <span>{link.label}</span>
                  {active && <Check className="h-4 w-4" />}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-[15px] font-medium text-white"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
