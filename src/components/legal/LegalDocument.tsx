import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { personalInfo } from "@/data/portfolio";

export type LegalSection = {
  /** Anchor id — also what the table of contents links to. */
  id: string;
  heading: string;
  body: React.ReactNode;
};

type Props = {
  /** Numbering used by PageHeader, matching the rest of the site. */
  index: string;
  kicker: string;
  title: React.ReactNode[];
  lede: React.ReactNode;
  /** Human-readable date, e.g. "4 October 2026". */
  updated: string;
  /** One-line statement of what the page covers, under the lede. */
  scope: string;
  sections: LegalSection[];
};

/**
 * Shared shell for the policy pages (privacy, terms, cookies,
 * accessibility, copyright).
 *
 * Deliberately plain, semantic and fully server-rendered: no animation
 * dependency, no client JS, one <h1>, sequential <h2>s, real anchor links.
 * A policy page that needs JavaScript to be readable is a policy page some
 * visitors — and some automated accessibility checks — will never see.
 */
export function LegalDocument({
  index,
  kicker,
  title,
  lede,
  updated,
  scope,
  sections
}: Props) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
      <PageHeader index={index} kicker={kicker} lines={title} lede={lede} />

      <div className="grid gap-12 pb-10 lg:grid-cols-12 lg:gap-16">
        {/* Contents rail — a real <nav> with a real list, so it is usable
            by keyboard, screen reader and crawler alike. */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Contents
            </p>
            <nav aria-label={`${kicker} contents`} className="mt-5">
              <ol className="space-y-2.5 border-l border-line pl-4">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="link-line font-mono text-[11px] uppercase tracking-[0.14em] text-mist transition-colors hover:text-paper"
                    >
                      <span className="text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>{" "}
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-faint">
              Last updated {updated}. Plain-language summary first, binding
              text below — where they differ, the section text governs.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <p className="border-l-2 border-ember pl-5 text-base leading-relaxed text-mist">
            {scope}
          </p>

          <div className="mt-12 space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] leading-tight text-paper">
                  {section.heading}
                </h2>
                <div className="prose-legal mt-5 space-y-4 text-[15px] leading-relaxed text-mist">
                  {section.body}
                </div>
              </section>
            ))}
          </div>

          {/* Contact block — the single place every policy page points a
              regulator, a journalist or a rights holder to. */}
          <div className="mt-16 rounded-3xl border border-line bg-ink/40 p-7 sm:p-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
              Questions about this page
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-mist">
              Write to{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                data-cursor="link"
                className="link-line text-paper"
              >
                {personalInfo.email}
              </a>{" "}
              with the page name in the subject line. Requests about your
              personal data are answered free of charge, normally the same
              working day.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="invert"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
            >
              <Mail className="h-4 w-4" />
              Email {personalInfo.name}
            </a>
          </div>

          <Link
            href="/"
            data-cursor="link"
            className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}