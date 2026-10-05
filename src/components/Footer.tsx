"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigationLinks, personalInfo } from "@/data/portfolio";
import { LegalNav } from "@/components/legal/LegalNav";
import { AnimatedLines } from "@/components/ui/AnimatedLines";
import { Reveal } from "@/components/ui/Reveal";
import { FooterWordmark } from "@/components/FooterWordmark";

const SOCIALS = [
  { label: "GitHub", href: personalInfo.githubUrl, brand: "github" as const },
  { label: "LinkedIn", href: personalInfo.linkedinUrl, brand: "linkedin" as const },
  { label: "WhatsApp", href: personalInfo.whatsappUrl, brand: "whatsapp" as const },
  { label: "Email", href: `mailto:${personalInfo.email}`, brand: "email" as const }
];

/**
 * The footer closes the page the way the hero opens it: oversized serif,
 * a live detail (the local clock), and the wordmark as a final texture.
 */
export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata"
        }).format(new Date())
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative mt-24 border-t border-line sm:mt-32">
      {/* Closing call */}
      <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
        <Link
          href="/contact"
          data-cursor="view"
          data-cursor-label="Talk"
          className="group block"
        >
          <AnimatedLines
            as="p"
            delay={0}
            lines={[
              "Have an idea?",
              <Fragment key="accent">
                Let&apos;s <em className="italic text-ember">build</em> it.
              </Fragment>
            ]}
            className="font-display text-[clamp(2.6rem,7.5vw,6rem)] leading-[1] text-paper"
          />
          <span
            aria-hidden="true"
            className="mt-8 inline-grid h-14 w-14 place-items-center rounded-full border border-line-strong text-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-paper group-hover:bg-paper group-hover:text-void"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      </div>

      {/* Directory */}
      <div className="border-t border-line">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 sm:py-16 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Sitemap
            </p>
            <ul className="mt-5 space-y-2.5">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-line font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Elsewhere
            </p>
            <ul className="mt-5 space-y-2.5">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    data-cursor="brand"
                    data-cursor-brand={social.brand}
                    className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-paper"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Direct
            </p>
            <ul className="mt-5 space-y-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="link-line normal-case tracking-[0.04em] transition-colors hover:text-paper"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personalInfo.phoneHref}`} className="link-line transition-colors hover:text-paper">
                  {personalInfo.phone}
                </a>
              </li>
              <li>{personalInfo.location}</li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Status
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-mist">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-dot" />
                {personalInfo.availabilityShort}
              </li>
              <li className="tabular-nums">
                Local time <span className="text-paper">{time || "—"}</span> IST
              </li>
              <li>{personalInfo.responseTime}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Policy pages — deliberately out of the main navigation. They must
          be reachable on every page (that is most of what makes them useful
          for a visitor) without competing with the five real sections.
          LegalNav marks the page you are reading with aria-current. */}
      <div className="border-t border-line">
        <LegalNav />
      </div>

      {/* Wordmark — hollow letters that fill under the cursor.
          The negative bottom margin closes the descender space so the
          name sits flush at the foot of the page. */}
      <div className="border-t border-line">
        <Reveal>
          <FooterWordmark />
        </Reveal>
      </div>
    </footer>
  );
}
