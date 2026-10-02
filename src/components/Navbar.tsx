"use client";

import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;

      setScrolled(y > 8);
      setProgress(Math.min(1, Math.max(0, y / max)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-canvas transition-shadow duration-300",
        scrolled ? "border-line shadow-soft" : "border-transparent"
      )}
    >
      {/* Spans the viewport edge to edge, so nothing floats in the middle */}
      <div className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-[11px] font-bold text-white transition-transform duration-300 group-hover:rotate-6">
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

        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-chip md:flex"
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
                    ? "bg-ink text-white"
                    : "text-faint hover:bg-surface-2 hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-surface text-ink transition-colors hover:border-line-strong md:hidden"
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

      {/* Reading progress */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-full bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-accent via-[#7b6bf2] to-coral transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-line bg-canvas md:hidden">
          <div className="w-full space-y-1 px-4 pb-4 pt-2 sm:px-6">
            {navigationLinks.map((link) => {
              const isActive = isCurrent(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-ink text-white"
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
              className="mt-1 block rounded-xl bg-accent px-3.5 py-3 text-center text-sm font-semibold text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
