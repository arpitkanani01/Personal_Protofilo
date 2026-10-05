import Link from "next/link";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The plain-English rules for using this site: what you may do with it, what is not guaranteed, and how liability is handled.`
};

const UPDATED = "4 October 2026";

export default function TermsPage() {
  return (
    <LegalDocument
      index="06"
      kicker="Terms"
      title={["The rules for", "using this site."]}
      lede="Plain-English terms of use. Written to be readable, and written to be honest about what a personal website can and cannot promise."
      updated={UPDATED}
      scope="These terms govern your use of this website. They are information, not legal advice: they were written for a one-person portfolio site with no paid features, no accounts and no user-generated content, and a lawyer in your jurisdiction should review them if your situation is more complicated than that."
      sections={[
        {
          id: "acceptance",
          heading: "Acceptance",
          body: (
            <p>
              By using this site you agree to these terms. If you do not agree,
              the only thing you need to do is close the tab — nothing here
              requires an account, a payment or a click-through. Where the law
              gives you rights that cannot lawfully be waived, this agreement
              does not reduce them.
            </p>
          )
        },
        {
          id: "what-you-may-do",
          heading: "What you may do",
          body: (
            <ul>
              <li>Read, browse, print and quote the site for personal or business use;</li>
              <li>
                link to any page using its canonical address, with or without
                attribution;
              </li>
              <li>
                quote short extracts — case studies, descriptions, figures — with
                a link back, which is the ordinary way to reference a portfolio;
              </li>
              <li>use automated tools only to the extent search engines do.</li>
            </ul>
          )
        },
        {
          id: "what-you-may-not-do",
          heading: "What you may not do",
          body: (
            <>
              <p>
                Nothing here attempts to restrict lawful use. The following are
                out of bounds because they harm the site or other people using
                it, not because the content is proprietary in the abstract:
              </p>
              <ul>
                <li>
                  attempt to gain unauthorised access to the site, its server or
                  its hosting account, including by scanning, brute force,
                  exploiting a vulnerability or bypassing rate limits;
                </li>
                <li>
                  interfere with the site's operation — denial-of-service
                  attempts, resource exhaustion, or deliberately introducing
                  malicious code;
                </li>
                <li>
                  copy the site as a whole, or substantial parts of it, to
                  republish or to build a competing service;
                </li>
                <li>
                  misrepresent the site or its author: this site is not affiliated
                  with, endorsed by, or representing any client, employer, school,
                  open-source project or vendor mentioned in a case study, and no
                  such party has approved this material;
                </li>
                <li>
                  collect personal data about visitors — including scraping the
                  contact page — without a lawful basis and without notice.
                </li>
              </ul>
              <p>
                Testing against this site is welcome{" "}
                <em>if</em> it stays within responsible disclosure: tell me
                first, use a test account you own, avoid other people's data, do
                not degrade availability, and give reasonable time to fix what you
                find. See the <Link href="/security">security policy</Link>.
              </p>
            </>
          )
        },
        {
          id: "no-warranty",
          heading: "No warranty, no guarantee",
          body: (
            <>
              <p>
                This site is provided <strong>"as is" and "as available"</strong>,
                with no warranty of any kind, express or implied, including
                fitness for a particular purpose, merchantability and
                non-infringement. To the fullest extent the law allows:
              </p>
              <ul>
                <li>
                  I do not warrant that the site will be available, uninterrupted,
                  timely or error-free;
                </li>
                <li>
                  content is general information and portfolio material — it is{" "}
                  <strong>not professional advice</strong> of any kind, legal,
                  financial, medical, tax or otherwise, and it should not be
                  relied on as such;
                </li>
                <li>
                  figures, dates and outcomes shown in case studies describe
                  particular projects and are not a promise or forecast of
                  results for anyone else's;
                </li>
                <li>
                  the site may contain inaccuracies or omissions, and may change
                  or disappear at any time.
                </li>
              </ul>
              <p>
                You use the site at your own risk. Nothing in these terms
                excludes liability that cannot lawfully be excluded.
              </p>
            </>
          )
        },
        {
          id: "intellectual-property",
          heading: "Intellectual property",
          body: (
            <>
              <p>
                The design, code, copy and visual identity of this site are mine
                and are protected by copyright and design rights. Ownership and
                licence of anything shown inside it — a client's logo, an
                open-source dependency, a screenshot, a typeface — belongs to its
                respective owner, and their terms apply. See the{" "}
                <Link href="/copyright">copyright and takedown notice</Link> for
                specifics.
              </p>
              <p>
                Client names and project details appear with permission; where
                that permission covers only this site, it does not extend to
                republishing the material.
              </p>
            </>
          )
        },
        {
          id: "third-party-links",
          heading: "Third-party links",
          body: (
            <p>
              The site links to GitHub, LinkedIn, WhatsApp, an email address and
              project repositories. I do not control those destinations and am
              not responsible for their content, availability, privacy practices
              or terms. Following an external link is at your own risk — check the
              domain before you type a password or card number into anything you
              arrive at.
            </p>
          )
        },
        {
          id: "liability",
          heading: "Limitation of liability",
          body: (
            <>
              <p>
                To the maximum extent permitted by law, I am not liable for any
                indirect, incidental, special, consequential or punitive damages,
                or for any loss of profits, revenue, data, goodwill or business
                opportunity, arising from your use of — or inability to use — this
                site or anything linked from it.
              </p>
              <p>
                Where liability cannot be excluded, it is limited to the total
                amount you paid to use the site, which is zero. Nothing here
                limits liability for fraud, for death or personal injury caused
                by negligence, or for anything else that applicable law does not
                permit to be limited.
              </p>
            </>
          )
        },
        {
          id: "indemnity",
          heading: "Indemnity",
          body: (
            <p>
              You agree to indemnify and hold harmless the author of this site
              against any claim, demand, loss or expense (including reasonable
              legal fees) arising from your breach of these terms, your misuse of
              the site, or your infringement of anyone else's rights.
            </p>
          )
        },
        {
          id: "law",
          heading: "Governing law and severability",
          body: (
            <>
              <p>
                These terms are governed by the laws of India, and the courts of
                <strong> Morbi, Gujarat</strong> have jurisdiction, without
                affecting any mandatory consumer protection or data protection
                rights you hold under the law of your own country of residence.
                If any provision is found unenforceable, the rest survives.
              </p>
              <p>
                If you are a consumer, this clause does not take away the
                protection of your home country's mandatory consumer law, and I
                would rather fix a problem than rely on a clause that a court
                would throw out.
              </p>
            </>
          )
        },
        {
          id: "changes",
          heading: "Changes and severability",
          body: (
            <p>
              These terms may be updated; the date below shows the current
              version, and the text that applied at any earlier date can be
              produced from the repository history. Continuing to use the site
              after a change means you accept the updated version. Questions:{" "}
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
            </p>
          )
        }
      ]}
    />
  );
}