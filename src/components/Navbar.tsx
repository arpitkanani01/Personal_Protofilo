"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navigationLinks } from "@/data/portfolio";
import { Check, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const [firstName, ...restOfName] = personalInfo.name.split(" ");
const lastName = restOfName.join(" ");

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="glass sticky top-0 z-50 w-full border-b border-line/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Monogram + name */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-[11px] font-bold text-white shadow-elevation-1">
            {personalInfo.monogram}
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm font-bold leading-none tracking-tight text-ink">
              {firstName}{" "}
              <span className="font-light text-faint">{lastName}</span>
            </span>
            <span className="mt-1 hidden font-mono text-[11px] leading-none text-faint sm:block">
              {personalInfo.title}
            </span>
          </span>
        </Link>

        {/* Desktop tabs */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-1 rounded-full border border-line bg-surface-2/70 p-1 md:flex"
        >
          {navigationLinks.map((link) => {
            const isActive = isCurrent(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-surface text-ink shadow-elevation-1"
                    : "text-faint hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-line-strong md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 space-y-1 rounded-2xl border border-line bg-surface p-2 shadow-lift">
            {navigationLinks.map((link) => {
              const isActive = isCurrent(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent-soft text-accent-ink"
                      : "text-muted hover:bg-surface-2"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <Check className="h-4 w-4" />}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 block rounded-xl bg-accent px-3.5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
