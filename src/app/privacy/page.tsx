import Link from "next/link";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${personalInfo.name} handles data on this site: no cookies, no trackers, no analytics, and what to do if you want something erased.`,
  robots: { index: true, follow: true }
};

const UPDATED = "4 October 2026";

export default function PrivacyPage() {
  return (
    <LegalDocument
      index="05"
      kicker="Privacy"
      title={["What happens to", "your data here."]}
      lede="The short version: this site has no backend, no cookies and no analytics, so there is almost nothing to collect and nothing to consent to."
      updated={UPDATED}
      scope="This notice describes what actually happens when you visit this site, and it is written to match the code rather than a generic template. It is information, not legal advice — if you run a business that handles customer data, have a lawyer in your jurisdiction review it before you rely on it."
      sections={[
        {
          id: "who-runs-this-site",
          heading: "Who runs this site",
          body: (
            <>
              <p>
                This site is operated by <strong>{personalInfo.name}</strong>, an
                independent software engineer based in {personalInfo.location}.
                There is no company behind it, no third-party operator and no
                marketing agency: one person, one repository, one web server.
              </p>
              <p>
                For any privacy question, a rights request or a complaint, write
                to{" "}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
                That address is monitored by me and nobody else. I am also the
                contact point for grievances under the Digital Personal Data
                Protection Act, 2023.
              </p>
            </>
          )
        },
        {
          id: "what-is-collected",
          heading: "What is collected when you just visit",
          body: (
            <>
              <p>
                Nothing that identifies you. Specifically, this site:
              </p>
              <ul>
                <li>sets <strong>no cookies</strong> and reads none;</li>
                <li>
                  runs <strong>no analytics, tag manager, pixel or A/B testing</strong>
                  , and loads nothing from Google Analytics, Plausible, Fathom,
                  Sentry or any similar service;
                </li>
                <li>
                  uses <strong>no local storage, session storage, IndexedDB or
                  fingerprinting</strong>;
                </li>
                <li>
                  embeds <strong>no third-party iframes</strong> — no YouTube,
                  no maps, no chat widget, no reCAPTCHA;
                </li>
                <li>
                  makes <strong>no network requests to any other domain</strong>.
                  Fonts and images are served from this origin, so opening a
                  page here does not tell Google, Meta or anyone else that you
                  were here;
                </li>
                <li>has no user accounts, no login and no paywall.</li>
              </ul>
              <p>
                Because of that, there is no cookie banner on this site, and
                there is no tracking consent to withdraw — because there is
                nothing to track. See the{" "}
                <Link href="/cookies">cookie notice</Link> for the detail.
              </p>
            </>
          )
        },
        {
          id: "server-logs",
          heading: "What the web server records",
          body: (
            <>
              <p>
                Every website, including this one, produces server access logs.
                When your browser loads a page, the web server writes an entry
                containing your IP address, the time of the request, the page
                requested, your browser's user-agent string and the referring
                page. Those logs are created automatically by the web server
                (Apache, or whatever host serves the export) and are not used by
                me for marketing, profiling or advertising.
              </p>
              <p>
                They exist for two legitimate purposes: keeping the site up, and
                investigating an attack or abuse. They are retained for as long as
                the hosting configuration keeps them — by default that is weeks,
                never years — and I do not copy them anywhere. If you want the
                exact retention window for the host currently serving this site,
                ask and I will tell you.
              </p>
            </>
          )
        },
        {
          id: "contact-form",
          heading: "The contact form and email",
          body: (
            <>
              <p>
                The contact form has <strong>no server component</strong>. When
                you press send, your browser builds a <code>mailto:</code> link
                and hands it to <strong>your own email client</strong>. The text
                you typed is never transmitted to this site, never written to a
                database and never seen by me until you press send in your own
                mail app. You can read exactly what will be sent before you send
                it.
              </p>
              <p>
                If you do send it, I receive an email from your address
                containing the name, address and message you typed. I use it for
                one purpose: replying to you. I do not add you to a mailing list,
                sell it, share it with advertisers, or use it to train anything.
                Project correspondence is kept while the conversation is live and
                for a reasonable archive afterwards; delete it on request.
              </p>
              <p>
                Prefer chat? The WhatsApp link opens WhatsApp, where the same
                applies under Meta's own privacy policy — you are entering
                WhatsApp's system, not mine, and I only see what you choose to
                send there.
              </p>
            </>
          )
        },
        {
          id: "legal-basis",
          heading: "Why processing is lawful",
          body: (
            <>
              <p>
                The lawful basis is <strong>legitimate interest</strong> under
                section 7 of India's Digital Personal Data Protection Act, 2023 —
                running the site and answering enquiries addressed to me — which
                maps to Article 6(1)(f) of the EU General Data Protection
                Regulation where that applies to a visitor in the EU. Consent
                under section 6 is not relied on for anything, because the site
                does not collect anything that would require it.
              </p>
              <p>
                No personal data is sold, rented, traded, disclosed to data
                brokers, or used for targeted advertising. No automated
                decision-making or profiling takes place anywhere on this site.
              </p>
            </>
          )
        },
        {
          id: "retention",
          heading: "How long data is kept",
          body: (
            <ul>
              <li>
                <strong>Server logs:</strong> the host's configured window,
                typically days to weeks. Not exported, not analysed.
              </li>
              <li>
                <strong>Emails you send me:</strong> kept while the enquiry is
                active and a reasonable archive afterwards, then deleted. Never
                used for marketing.
              </li>
              <li>
                <strong>Everything else:</strong> there is nothing else. No
                database, no user table, no backup containing your data.
              </li>
            </ul>
          )
        },
        {
          id: "your-rights",
          heading: "Your rights",
          body: (
            <>
              <p>
                Whatever the law that applies to you says, the practical
                position is the same: email me and I will do it, free, usually the
                same working day. You can ask me to:
              </p>
              <ul>
                <li>
                  <strong>access</strong> the personal data I hold about you and
                  get a copy of it;
                </li>
                <li>
                  <strong>correct</strong> anything inaccurate;
                </li>
                <li>
                  <strong>erase</strong> it — for email correspondence this
                  usually means deleting the thread, since I keep no other copy;
                </li>
                <li>
                  <strong>withdraw consent</strong>, where consent was ever the
                  basis (nothing here currently is);
                </li>
                <li>
                  <strong>nominate someone</strong> to exercise these rights on
                  your behalf, if you want;
                </li>
                <li>
                  <strong>complain</strong> to a regulator — see below.
                </li>
              </ul>
              <p>
                Under the DPDP Act the response clock is 30 days from a verified
                request; in practice it takes minutes. Under the GDPR, one month,
                extendable by two further months for a complex request. Under
                the CCPA/CPRA, a consumer request must be answered within 45
                days, also in practice immediately. If I hold no data about you,
                I will say so plainly rather than "find nothing".
              </p>
              <p>
                If you are unhappy with how I handled a request, you can escalate
                to the Data Protection Board of India, or — for EU/UK visitors —
                to your local supervisory authority or the Irish Data Protection
                Commission, and I will support you with the transaction record.
              </p>
            </>
          )
        },
        {
          id: "children",
          heading: "Children",
          body: (
            <p>
              This is a personal portfolio aimed at adults and at people hiring a
              developer. It is not directed at children, and I do not knowingly
              collect data from anyone under 18. If you believe a child has sent
              me personal data, email me and I will delete it immediately — that
              is the position the DPDP Act, 2023 (section 9) and the US COPPA
              regime expect of an operator acting in good faith.
            </p>
          )
        },
        {
          id: "security",
          heading: "How this site is protected",
          body: (
            <>
              <p>
                Nothing is stored, so the main risk is not data theft but
                tampering. When this site is deployed to a public host it is
                served as static files over HTTPS, with a strict
                Content-Security-Policy, clickjacking and MIME-sniffing
                protection, a restrictive permissions policy and automatic
                redirect of any remaining HTTP traffic to HTTPS. The source, the
                build and the dependency set are scanned for known
                vulnerabilities and for leaked credentials before every release —
                the exact checks, and how to run them yourself, are in the{" "}
                <Link href="/security">security policy</Link>.
              </p>
              <p>
                No system is perfectly secure. If you believe this site has been
                compromised, email me immediately — see the{" "}
                <Link href="/security">security policy</Link> for what to
                include so it can be fixed fastest.
              </p>
            </>
          )
        },
        {
          id: "changes",
          heading: "Changes to this notice",
          body: (
            <>
              <p>
                If a change is material — for example if this site ever gains a
                server, an account or analytics — the date below changes and the
                new version is published here before it takes effect. A cookie
                banner and an explicit opt-in would appear at the same time.
              </p>
              <p>
                Current version: {UPDATED}. Superseded versions are available on
                request; the exact text that applied on any past date can be
                produced from the public repository history.
              </p>
            </>
          )
        }
      ]}
    />
  );
}