import { personalInfo } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Contact | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "Get in touch with Arpit Kanani for projects, contracts, or engineering inquiries."
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
      <PageHeader
        eyebrow="Contact"
        title="Let's build something."
        description="Available for freelance projects, contracts, and full-time roles. I reply within 24 hours."
      />

      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
              Direct contact
            </h2>

            <div className="mt-5 space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3.5 transition-colors hover:border-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium text-faint">
                    Email
                  </span>
                  <span className="block truncate text-sm font-medium text-ink">
                    {personalInfo.email}
                  </span>
                </span>
              </a>

              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3.5 transition-colors hover:border-accent"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium text-faint">
                    Phone / WhatsApp
                  </span>
                  <span className="block text-sm font-medium text-ink">
                    {personalInfo.phone}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[11px] font-medium text-faint">
                    Based in
                  </span>
                  <span className="block text-sm font-medium text-ink">
                    {personalInfo.location}
                  </span>
                </span>
              </div>
            </div>

            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
              Profiles
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "GitHub", href: personalInfo.githubUrl },
                { label: "LinkedIn", href: personalInfo.linkedinUrl }
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
