import Link from "next/link";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description:
    "This site sets no cookies, no local storage and no trackers — so there is nothing to consent to and nothing to clear."
};

const UPDATED = "4 October 2026";

export default function CookiesPage() {
  return (
    <LegalDocument
      index="07"
      kicker="Cookies"
      title={["No cookies.", "No banner, no tracking."]}
      lede="This is the whole cookie notice: this site sets no cookies, no similar storage, and no tracking technology of any kind."
      updated={UPDATED}
      scope="Cookies and similar technologies (local storage, pixels, fingerprinting) are the usual way websites follow people across the internet. This one does not. That makes this notice short, and it is the reason there is no consent banner to click."
      sections={[
        {
          id: "summary",
          heading: "Summary",
          body: (
            <>
              <p>
                Cookies set by this site: <strong>zero</strong>. Similar
                technologies set by this site: <strong>zero</strong>. Analytics,
                tag managers, pixels, session recorders, A/B testing and
                fingerprinting: <strong>none</strong>.
              </p>
              <p>
                There is no cookie banner here because there is no non-essential
                cookie to ask you about. Under ePrivacy rules in the EU/UK and
                the consent requirements that follow, consent is only needed for
                non-essential storage — and there is none.
              </p>
            </>
          )
        },
        {
          id: "how-to-verify",
          heading: "How you can verify this",
          body: (
            <>
              <p>
                Claims like this are cheap, so here is how to check rather than
                take my word for it:
              </p>
              <ul>
                <li>
                  open browser DevTools → <strong>Application → Cookies</strong>:
                  the list is empty for this origin;
                </li>
                <li>
                  DevTools → <strong>Network</strong>, reload the page: every
                  request goes to this site's own domain — no third-party hosts,
                  no beacons;
                </li>
                <li>
                  <strong>Console</strong>: type{" "}
                  <code>document.cookie</code> and it returns an empty string;
                </li>
                <li>
                  <strong>Settings → Privacy</strong> → third-party cookies: no
                  site here needs a permission prompt, because none of them is
                  contacted.
                </li>
              </ul>
            </>
          )
        },
        {
          id: "what-browsers-store",
          heading: "What your browser may store anyway",
          body: (
            <p>
              Page rendering can leave temporary browser artefacts — a cache
              entry, a back/forward cache entry, an in-memory session restore —
              that are not cookies, are controlled by your browser rather than
              by this site, are not readable by the site, and are cleared when
              you close the tab or clear browsing data. Nothing in them is sent
              anywhere.
            </p>
          )
        },
        {
          id: "outbound-services",
          heading: "If you follow a link off this site",
          body: (
            <p>
              GitHub, LinkedIn, WhatsApp and your email provider all operate
              their own systems with their own cookies and privacy practices. If
              you click through, you are a visitor on their site and their
              policies apply — this notice covers only pages served from this
              domain, and none of that traffic ever returns to me.
            </p>
          )
        },
        {
          id: "if-this-changes",
          heading: "If this ever changes",
          body: (
            <p>
              Adding analytics or a chat widget would change this page and the
              privacy notice, and a consent banner would appear before any
              non-essential storage was set. In the meantime, if you find
              something on this site behaving like a tracker, please report it —
              <Link href="/security">security policy</Link> — and it will be
              treated as a defect, not a matter of opinion. Questions about
              privacy itself:{" "}
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
            </p>
          )
        }
      ]}
    />
  );
}