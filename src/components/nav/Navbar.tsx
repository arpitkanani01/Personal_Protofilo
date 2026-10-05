"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navigationLinks, personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { getLenis } from "@/lib/lenis";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Floating, detached pill navigation. Slides away when the reader heads
 * down the page and returns the moment they scroll back up. Collapses
 * into a full-screen menu on small screens.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const firstMobileLink = useRef<HTMLAnchorElement | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    // Never hide at the top of the page; hide only on a real downward run.
    if (y > previous && y > 140) setHidden(true);
    else if (y < previous) setHidden(false);
  });

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Lock page scroll while the mobile menu is open, trap Tab inside the
  // overlay, and hand focus back to the hamburger when it closes.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    firstMobileLink.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const overlay = overlayRef.current;
      if (!overlay) return;
      const focusables = overlay.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && overlay.contains(active);

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      // Focus returns to the control that opened the menu.
      hamburgerRef.current?.focus();
    };
  }, [open]);

  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-140%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-3 z-[60] flex justify-center px-4 sm:top-5"
      >
        <div
          className={cn(
            "flex h-[3.75rem] items-center rounded-full border border-line bg-ink/70 pl-[0.9rem] pr-[0.75rem] shadow-lift backdrop-blur-md",
            open && "border-line-strong bg-ink/90"
          )}
        >
          <Link
            href="/"
            onClick={closeMenu}
            aria-label={`${personalInfo.name} — home`}
            data-cursor="link"
            className="flex shrink-0 items-center gap-[0.65rem] whitespace-nowrap rounded-full px-[0.5rem] py-[0.5rem]"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper font-brand text-[11px] font-bold tracking-[0.04em] text-void">
              {personalInfo.monogram}
            </span>
            <span className="flex items-baseline gap-[0.35em]">
              <span className="font-brand text-[15px] font-bold text-paper">
                Arpit
              </span>
              <span className="font-brand text-[15px] font-medium tracking-[0.02em] text-faint">
                Kanani
              </span>
            </span>
          </Link>

          {/* Desktop links with a sliding active indicator */}
          <nav
            aria-label="Primary"
            className="ml-[1rem] hidden items-center gap-[0.3rem] md:flex"
          >
            {navigationLinks.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className="relative rounded-full px-[1.05em] py-[0.6em] text-sm font-medium transition-colors duration-300"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-line-strong bg-ink-3"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 transition-colors duration-300",
                      active ? "text-paper" : "text-mist hover:text-paper"
                    )}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* CTA — desktop pill in the bar; falls into the mobile menu below */}
          <Link
            href="/contact"
            data-cursor="invert"
            className="ml-[1rem] mr-[0.2rem] hidden items-center gap-[0.5em] rounded-full bg-paper px-[1.25em] py-[0.62em] text-[13px] font-semibold text-void transition-colors duration-300 hover:bg-ember hover:text-void lg:inline-flex"
          >
            Let&apos;s Work Together
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* Compact CTA for the tablet band (768–1023px) — the full pill
              would overflow the bar here, so a round arrow carries the
              same destination until lg brings the pill back. */}
          <Link
            href="/contact"
            aria-label="Let's work together"
            data-cursor="invert"
            className="ml-[1rem] mr-[0.2rem] hidden h-9 w-9 shrink-0 place-items-center rounded-full bg-paper text-void transition-colors duration-300 hover:bg-ember md:grid lg:hidden"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-paper transition-colors hover:bg-ink-3 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-void/95 px-6 pb-10 pt-24 backdrop-blur-sm md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {navigationLinks.map((link, index) => {
                const active = isCurrent(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.55, ease: EASE }}
                  >
                    <Link
                      ref={index === 0 ? firstMobileLink : undefined}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-line py-4"
                    >
                      <span
                        className={cn(
                          "font-mono text-[11px] tracking-[0.2em]",
                          active ? "text-ember" : "text-faint"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display text-4xl leading-none transition-colors",
                          active ? "italic text-ember" : "text-paper group-hover:text-mist"
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA lives inside the collapsed menu on small screens */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.55, ease: EASE }}
            >
              <Link
                href="/contact"
                onClick={closeMenu}
                data-cursor="invert"
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
              >
                Let&apos;s Work Together
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-col gap-3"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {personalInfo.availabilityShort}
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-mono text-sm text-mist underline-offset-4 hover:text-paper hover:underline"
              >
                {personalInfo.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
