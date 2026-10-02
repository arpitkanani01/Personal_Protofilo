"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navigationLinks } from "@/data/portfolio";
import { Check, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TouchLink } from "@/components/TouchLink";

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
    /* The bar floats: inset from the top and sides instead of welded to
       the top edge, so the page keeps moving underneath it. */
    <header className="sticky top-2 z-50 px-3 sm:top-3 sm:px-4 lg:px-6">
      <div
        className={cn(
          "liquid-bar mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 rounded-2xl border border-line px-2.5 transition-shadow duration-300",
          scrolled ? "shadow-lift" : "shadow-soft"
        )}
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-xl px-1.5 py-1.5 transition-colors hover:bg-surface-2"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-[11px] font-bold text-white transition-colors duration-300 group-hover:bg-accent">
            {personalInfo.monogram}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-bold leading-none tracking-tight text-ink">
              {firstName}{" "}
              <span className="font-light text-faint">{lastName}</span>
            </span>
            <span className="mt-1 font-mono text-[10px] leading-none text-faint">
              {personalInfo.title}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1 md:flex"
        >
          {navigationLinks.map((link) => {
            const isActive = isCurrent(link.href);

            return (
              <TouchLink
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-muted hover:text-accent-ink"
                )}
              >
                {/* Liquid layer: hidden until hover, pressed in on click. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-full transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-b from-ink to-[#2b2419] shadow-chip"
                      : "liquid opacity-0 group-hover:opacity-100 group-active:scale-[0.95]"
                  )}
                />
                <span className="relative z-10">{link.label}</span>
              </TouchLink>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <TouchLink
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-b from-white/25 to-transparent transition-opacity duration-200 group-active:opacity-0"
            />
            <span className="relative z-10">Get in touch</span>
          </TouchLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-line bg-surface text-ink transition-colors duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent-ink md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>

        {/* Reading progress, inside the floating bar */}
        <div
          className="absolute inset-x-3 bottom-0 h-[2px] overflow-hidden rounded-full bg-line/70"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent via-[#7b6bf2] to-coral transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="liquid-bar mx-auto mt-2 w-full max-w-6xl rounded-2xl border border-line p-2 md:hidden">
          {navigationLinks.map((link) => {
            const isActive = isCurrent(link.href);

            return (
              <TouchLink
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-ink text-white"
                    : "text-muted hover:bg-accent-soft hover:text-accent-ink"
                )}
              >
                <span className="relative z-10">{link.label}</span>
                {isActive && <Check className="relative z-10 h-4 w-4" />}
              </TouchLink>
            );
          })}

          <TouchLink
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-1 flex items-center justify-center rounded-xl bg-accent px-3.5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-ink"
          >
            <span className="relative z-10">Get in touch</span>
          </TouchLink>
        </div>
      )}
    </header>
  );
}
