import type { Metadata } from "next";
import { Fragment } from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `${personalInfo.availability}. Email, WhatsApp or the form — ${personalInfo.responseTime.toLowerCase()}.`
};

const CHANNELS = [
  {
    label: "GitHub",
    handle: "@SavageStorm1",
    href: personalInfo.githubUrl,
    brand: "github" as const,
    icon: Github,
    solid: true
  },
  {
    label: "LinkedIn",
    handle: "Arpit Kanani",
    href: personalInfo.linkedinUrl,
    brand: "linkedin" as const,
    icon: Linkedin,
    solid: false
  },
  {
    label: "WhatsApp",
    handle: personalInfo.phone,
    href: personalInfo.whatsappUrl,
    brand: "whatsapp" as const,
    icon: MessageCircle,
    solid: false
  },
  {
    label: "Email",
    handle: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    brand: "email" as const,
    icon: Mail,
    solid: false
  }
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <PageHeader
        index="04"
        kicker="Contact"
        lines={[
          "Let's build",
          <Fragment key="accent">
            something <em className="italic text-ember">together.</em>
          </Fragment>
        ]}
        lede="Freelance, contracts and full-time roles — all open. Tell me the problem and I'll come back with a scope."
      />

      <div className="grid gap-16 pb-10 sm:grid-cols-12 sm:gap-10">
        {/* Direct details */}
        <div className="sm:col-span-5">
          <Reveal>
            <dl>
              {[
                { term: "Email", detail: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { term: "Phone", detail: personalInfo.phone, href: `tel:${personalInfo.phoneHref}` },
                { term: "Location", detail: personalInfo.location },
                { term: "Response", detail: personalInfo.responseTime }
              ].map((row) => (
                <div key={row.term} className="border-t border-line py-5 last:border-b">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
                    {row.term}
                  </dt>
                  <dd className="mt-2 text-lg text-paper">
                    {row.href ? (
                      <a href={row.href} data-cursor="link" className="link-line">
                        {row.detail}
                      </a>
                    ) : (
                      row.detail
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-dot" />
              {personalInfo.availability}
            </p>
          </Reveal>

          {/* Branded channels — hover one and watch the cursor take its colour */}
          <Reveal delay={0.15}>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  data-cursor="brand"
                  data-cursor-brand={channel.brand}
                  className={
                    channel.solid
                      ? "flex items-center gap-2.5 rounded-xl bg-paper px-4 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember hover:text-void"
                      : "flex items-center gap-2.5 rounded-xl border border-line-strong px-4 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper"
                  }
                >
                  <channel.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{channel.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Front-end-only form */}
        <div className="sm:col-span-7">
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
