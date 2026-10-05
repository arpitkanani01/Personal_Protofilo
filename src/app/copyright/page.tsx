import Link from "next/link";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Copyright & Takedown",
  description: `Who owns what on this site, how third-party assets are used, and how to submit a copyright takedown notice.`
};

const UPDATED = "4 October 2026";
/* Evaluated when the site is built, so the © year advances on every
   rebuild without a client-side date (which would flash or mismatch on
   hydration). A static export cannot do better than build time. */
const YEAR = new Date().getFullYear();

export default function CopyrightPage() {
  return (
    <LegalDocument
      index="08"
      kicker="Copyright"
      title={["Ownership, licensing", "& takedown."]}
      lede="Who owns what here, what belongs to somebody else, and what to do if you think something here is yours."
      updated={UPDATED}
      scope="This notice covers the content of this site, the licence granted to you for using it, third-party material shown within it, and the formal process for reporting an infringement claim."
      sections={[
        {
          id: "ownership",
          heading: "What I own",
          body: (
            <>
              <p>
                <strong>
                  © {YEAR} {personalInfo.name}. All rights reserved.
                </strong>
              </p>
              <p>
                The site design, source code, written copy, case-study
                descriptions, layout and visual identity are the original work of{" "}
                <strong>{personalInfo.name}</strong> and are protected by
                copyright (and, where applicable, design rights) under the
                Copyright Act, 1957 and equivalent law elsewhere. They are not
                licensed for republication.
              </p>
              <p>
                Where work is published under an open licence, that licence —
                shown in the relevant repository — governs it and takes precedence
                over this notice for that work.
              </p>
            </>
          )
        },
        {
          id: "third-party-assets",
          heading: "What belongs to others",
          body: (
            <>
              <p>
                Not everything here is mine. The site displays or links to:
              </p>
              <ul>
                <li>
                  third-party and open-source software used to build it, under its
                  own licence (Next.js, React, Tailwind CSS, Lenis, Motion and
                  friends);
                </li>
                <li>
                  typefaces (Inter, Instrument Serif, JetBrains Mono), served from
                  this site's own origin and used under their open licences;
                </li>
                <li>
                  project names, screenshots and brief descriptions relating to
                  work done for others, used with permission, and only as needed to
                  describe the engineering work;
                </li>
                <li>
                  names, logos and trademarks of clients, employers and open-source
                  projects, which remain the property of their respective owners
                  and are used nominatively to identify the subject of the work.
                </li>
              </ul>
              <p>
                No endorsement is claimed or implied in either direction. In
                particular, appearing in a case study does not mean a client
                reviewed, approved or stands behind this page, and the client is
                not responsible for anything written here.
              </p>
            </>
          )
        },
        {
          id: "licence",
          heading: "Licence granted to you",
          body: (
            <p>
              You are welcome to read, quote and link to this site, and to quote
              short extracts with attribution and a link. You are not granted a
              licence to republish the site or substantial parts of it, to
              misrepresent it, or to reuse the design or code as your own. The{" "}                <Link href="/terms">terms of use</Link> set this out in full.
            </p>
          )
        },
        {
          id: "takedown",
          heading: "Submitting a takedown notice",
          body: (
            <>
              <p>
                If you own the copyright in material that appears on this site
                without permission, send a notice to{" "}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                . A complete notice includes:
              </p>
              <ul>
                <li>your physical or electronic signature;</li>
                <li>
                  identification of the copyrighted work you claim has been
                  infringed;
                </li>
                <li>
                  the exact URL(s) on this site where the material appears;
                </li>
                <li>your name, address, telephone number and email address;</li>
                <li>
                  a statement that you have a good-faith belief the use is not
                  authorised by the copyright owner, its agent, or the law;
                </li>
                <li>
                  a statement, under penalty of perjury, that the information in
                  the notice is accurate and that you are the owner or authorised
                  to act on the owner's behalf.
                </li>
              </ul>
              <p>
                Valid notices are acted on promptly — normally within two working
                days — by removing the material, disabling the link or resolving
                it with the account holder. Notices that are incomplete or
                abusive are ignored. There is no fee for a valid notice, and
                misrepresented notices carry legal liability in most
                jurisdictions, so please be sure before sending.
              </p>
            </>
          )
        },
        {
          id: "counter-notice",
          heading: "If your material was removed in error",
          body: (
            <p>
              A removal is reversible: email the same address with the URL, the
              material you want restored, and a statement under penalty of
              perjury that the removal was a mistake or misidentification. It will
              be restored once verified.
            </p>
          )
        },
        {
          id: "indian-law",
          heading: "Position under Indian law",
          body: (
            <p>
              These notices follow the structure of section 52 of the Copyright
              Act, 1957 and the IT Act, 2000. Certain infringements — including
              falsely representing a work as one's own and using another person's
              identity to obtain a benefit — additionally attract civil and
              criminal liability under those Acts. This site's content is
              original or used with permission, and it does not represent itself
              as the work of anyone else.
            </p>
          )
        }
      ]}
    />
  );
}