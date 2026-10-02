import Link from "next/link";
import { personalInfo, navigationLinks, services } from "@/data/portfolio";
import { ArrowUpRight, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const [firstName, ...surnameParts] = personalInfo.name.split(" ");
  const surname = surnameParts.join(" ");

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-white">
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Identity */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black font-display text-xs font-bold text-white ring-1 ring-white/20">
                {personalInfo.monogram}
              </span>
              <span className="font-display text-base tracking-tight">
                <span className="font-bold text-white">{firstName}</span>{" "}
                <span className="font-normal text-white/50">{surname}</span>
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/60">
              {personalInfo.tagline}
            </p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              <span>{personalInfo.email}</span>
            </a>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + social */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Focus
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 4).map((service) => (
                <li key={service.number} className="text-sm text-white/65">
                  {service.title}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "GitHub", href: personalInfo.githubUrl },
                { label: "LinkedIn", href: personalInfo.linkedinUrl },
                { label: "WhatsApp", href: personalInfo.whatsappUrl }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-white/35 hover:text-white"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © {year} {personalInfo.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono">{personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
