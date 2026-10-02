import { personalInfo } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Reveal } from "@/components/Reveal";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone
} from "lucide-react";

export const metadata = {
  title: "Contact | Arpit Kanani — Full Stack & AI/ML Engineer",
  description:
    "Get in touch with Arpit Kanani for projects, contracts, or engineering inquiries."
};

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      <PageBackdrop height="640px" />

      <div className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Contact"
          title="Let's build something."
          description="Available for freelance projects, contracts, and full-time roles. I reply within 24 hours."
        />

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {/* Details */}
          <Reveal className="space-y-6 md:col-span-5">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                Direct contact
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-ink transition-colors hover:text-accent"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft">
                    <Mail className="h-4 w-4 text-accent-ink" />
                  </span>
                  <span className="font-mono text-xs">{personalInfo.email}</span>
                </a>

                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink transition-colors hover:text-accent"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft">
                    <Phone className="h-4 w-4 text-accent-ink" />
                  </span>
                  <span className="font-mono text-xs">{personalInfo.phone}</span>
                </a>

                <div className="flex items-center gap-3 text-muted">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-warm">
                    <MapPin className="h-4 w-4 text-ink" />
                  </span>
                  <span className="font-mono text-xs">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                Profiles
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal className="md:col-span-7" delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
