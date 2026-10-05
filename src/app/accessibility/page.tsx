import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Accessibility",
  description: `Accessibility statement for this site: the standard it is built to, what was done, known limitations, and how to report a barrier.`
};

const UPDATED = "4 October 2026";

export default function AccessibilityPage() {
  return (
    <LegalDocument
      index="09"
      kicker="Accessibility"
      title={["Built to be", "usable by everyone."]}
      lede="An accessibility statement is the document a screen-reader user, a compliance auditor or a future employee checks before deciding whether this site respects them. So it states the standard, the work, the gaps and the phone number."
      updated={UPDATED}
      scope="Accessibility on a small website is not primarily a legal question, it is a practical one: a site that excludes people loses customers, loses candidates, and in several jurisdictions creates liability. This page documents what has been done so that claim is checkable."
      sections={[
        {
          id: "conformance",
          heading: "Conformance target",
          body: (
            <>
              <p>
                This site is <strong>designed and built to conform to WCAG 2.2
                Level AA</strong> (W3C Recommendation, October 2023). Conformance
                is claimed for this site as published on this domain, at the
                reference standard version{" "}
                <code>WCAG 2.2</code>.
              </p>
              <p>
                Three separate rules can require a site like this to meet an
                accessibility standard: the Americans with Disabilities Act
                (ADA) as applied to "places of public accommodation" in the
                United States, Section 508 for US federal agencies, and the
                European Accessibility Act, which has applied since 28 June 2025.
                In India the Rights of Persons with Disabilities Act, 2016
                applies to specified establishments. Whether any of them binds an
                individual portfolio site depends on where the visitor is and who
                the operator is treated as. This site is built to the standard
                regardless, because building it to the standard is the cheapest
                way to be sure.
              </p>
            </>
          )
        },
        {
          id: "measures",
          heading: "What has been done",
          body: (
            <ul>
              <li>
                <strong>Keyboard:</strong> every control is reachable and operable
                with Tab, Shift+Tab, Enter, Space and Escape. The mobile menu
                closes on Escape, the skip link jumps to{" "}
                <code>#main-content</code>, and focus returns to the trigger.
              </li>
              <li>
                <strong>Visible focus:</strong> a 2px ember outline with 3px offset
                is defined once, globally, for every focusable element — never
                removed with <code>outline: none</code>.
              </li>
              <li>
                <strong>Contrast:</strong> every text colour clears WCAG 1.4.3
                against every surface it appears on — 4.5:1 for body and label
                text, well above the 3:1 minimum for large headings. The palette
                was re-tuned specifically to reach this, and the token values are
                checked by <code>npm run security</code>.
              </li>
              <li>
                <strong>Reduced motion:</strong>{" "}
                <code>prefers-reduced-motion: reduce</code> collapses animation
                durations, looping marquees, the parallax field, the custom cursor
                and smooth scrolling. No content is motion-dependent.
              </li>
              <li>
                <strong>Structure:</strong> one <code>h1</code> per page, ordered
                headings, landmark elements, a <code>nav</code> labelled for each
                navigation region, <code>aria-current</code> on the active link.
              </li>
              <li>
                <strong>Status messages:</strong> the contact form's confirmation
                is a live region, so a screen reader hears it without losing
                focus.
              </li>
              <li>
                <strong>Decoration:</strong> the canvas background, film grain,
                icons and decorative shapes are{" "}
                <code>aria-hidden</code> and removed from the accessibility tree.
              </li>
              <li>
                <strong>Zoom and reflow:</strong> the layout is fluid and usable at
                200% zoom and at 320px width; nothing needs horizontal scrolling.
              </li>
              <li>
                <strong>No third-party barriers:</strong> there is no embedded
                video, chat widget, CAPTCHA or map on this site — the usual
                source of inaccessible third-party content.
              </li>
            </ul>
          )
        },
        {
          id: "limitations",
          heading: "Known limitations",
          body: (
            <>
              <p>
                Stated plainly rather than buried, because a statement that
                claims perfection is worthless:
              </p>
              <ul>
                <li>
                  The custom cursor, the cursor lens labels and the magnetic
                  hover effects are <strong>pointer-only decoration</strong>. They
                  carry no information that is unavailable another way, they never
                  replace the native cursor for keyboard users, and they disable
                  themselves entirely when the visitor prefers reduced motion.
                </li>
                <li>
                  Some decorative text animation (the scrolling marquee) is
                  looping. It is paused for reduced-motion visitors, but a
                  visitor who does not set that preference sees movement on
                  scroll.
                </li>
                <li>
                  The site has been tested by keyboard, by screen reader and by
                  contrast measurement, but{" "}
                  <strong>has not been audited by an independent accessibility
                  specialist</strong> and no formal conformance claim has been
                  externally verified.
                </li>
              </ul>
            </>
          )
        },
        {
          id: "feedback",
          heading: "Reporting a barrier",
          body: (
            <>
              <p>
                If any part of this site is difficult or impossible for you to
                use, please say so. Email{" "}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                with the page address and a short description of what happened.
              </p>
              <ul>
                <li>
                  Acknowledgement: <strong>within 2 working days</strong>.
                </li>
                <li>
                  Evaluation and a plan: <strong>within 10 working days</strong>.
                </li>
                <li>
                  Fixes that need only a code change: shipped{" "}
                  <strong>as soon as practical, normally within 20 working
                  days</strong>.
                </li>
                <li>
                  You get the outcome in writing, and an explanation if a fix was
                  not possible. Accessibility barriers are treated as defects, not
                  feature requests.
                </li>
              </ul>
            </>
          )
        },
        {
          id: "escalation",
          heading: "If the response is not satisfactory",
          body: (
            <>
              <p>
                Internal complaints failing is the most common failure mode of
                accessibility policies, so the external route is stated up front.
                If the outcome above does not resolve the barrier, you may:
              </p>
              <ol>
                <li>
                  escalate to an alternative dispute resolution provider or the
                  relevant ombudsman, depending on your jurisdiction; or
                </li>
                  <li>
                  bring proceedings before the appropriate authority — for
                  example the U.S. Department of Justice under the ADA, the
                  Equality and Human Rights Commission or an industry regulator in
                  the UK, or the relevant authority under the European
                  Accessibility Act in the EU.
                </li>
              </ol>
              <p>
                Raising an external complaint will not affect your ability to
                work with me in any way.
              </p>
            </>
          )
        }
      ]}
    />
  );
}