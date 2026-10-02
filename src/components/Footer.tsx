import Link from "next/link";
import {
  personalInfo,
  navigationLinks,
  services
} from "@/data/portfolio";
import { ArrowUpRight, Mail } from "lucide-react";

const [firstName, ...restOfName] = personalInfo.name.split(" ");
const lastName = restOfName.join(" ");

const socials = [
  { label: "GitHub", href: personalInfo.githubUrl },
  { label: "LinkedIn", href: personalInfo.linkedinUrl },
  { label: "WhatsApp", href: personalInfo.whatsappUrl }
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-white">
      {/* Texture and warmth, purely decorative */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-dark opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-1/5 h-80 w-80 rounded-full bg-coral/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white font-mono text-[11px] font-bold text-ink">
              {personalInfo.monogram}
            </span>
            <span className="font-display text-sm font-bold tracking-tight">
              {firstName} <span className="font-light text-white/60">{lastName}</span>
            </span>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            Crafting resilient distributed systems and refined web
            applications.
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-white/80 transition-colors hover:border-accent hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            {personalInfo.email}
          </a>
        </div>

        {/* Navigate */}
        <div>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Navigate
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Focus */}
        <div>
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Focus
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.number} className="text-white/70">
                {service.title}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 font-mono text-[11px] text-white/70 transition-colors hover:border-accent hover:text-white"
              >
                {social.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-[11px] text-white/45 sm:flex-row sm:px-8">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js
            &amp; Tailwind CSS.
          </span>
          <span>{personalInfo.location}</span>
        </div>
      </div>
    </footer>
  );
}
