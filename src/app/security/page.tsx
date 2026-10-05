import Link from "next/link";
import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Security Policy",
  description: `How to report a security problem on this site, what response to expect, and how this site is protected.`
};

const UPDATED = "4 October 2026";

export default function SecurityPolicyPage() {
  return (
    <LegalDocument
      index="10"
      kicker="Security"
      title={["Found a hole?", "Tell me first."]}
      lede="A public, plain-language commitment to how security problems are handled here — before anything goes wrong, so nobody has to guess who to tell."
      updated={UPDATED}
      scope="This is the responsible disclosure policy for this site. It exists because the alternative — researchers testing blind and users finding out late — is worse for everyone."
      sections={[
        {
          id: "reporting",
          heading: "How to report a vulnerability",
          body: (
            <>
              <p>
                Email{" "}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                with{" "}
                <code>SECURITY</code> in the subject line. Please include the page
                address, what you observed, and the steps to reproduce it.
              </p>
              <p>
                This is a personal site, so the "intake" address is the same
                mailbox as the contact form — nothing is filtered into a system you
                cannot see, and no third-party service receives your report.
              </p>
            </>
          )
        },
        {
          id: "in-scope",
          heading: "What is in scope",
          body: (
            <ul>
              <li>any page served from this domain;</li>
              <li>
                the build output, deployment process and public repository of this
                site;
              </li>
              <li>
                dependencies bundled into the shipped site, and the server
                configuration that serves it.
              </li>
            </ul>
          )
        },
        {
          id: "out-of-scope",
          heading: "What is not in scope",
          body: (
            <ul>
              <li>
                <strong>social engineering</strong> — phishing, pretexting,
                pretending to be the site owner;
              </li>
              <li>
                <strong>automated vulnerability scanning</strong> of the live
                host, port scanning, or denial-of-service of any kind. There is no
                reward programme here, and load has to stay available to real
                visitors;
              </li>
              <li>
                findings that require an already-compromised host, an already
                compromised developer machine, or physical access;
              </li>
              <li>
                <strong>missing security headers on a development machine</strong>,{" "}
                or the http://localhost copy before the server config is applied;
              </li>
              <li>
                reports generated purely by an automated scanner with no
                demonstrated impact — send them anyway if you like, but they will
                be closed as informative.
              </li>
            </ul>
          )
        },
        {
          id: "what-to-expect",
          heading: "What to expect after you report",
          body: (
            <>
              <ol>
                <li>
                  <strong>Acknowledgement within 2 working days</strong>, even if the
                  report is later closed.
                </li>
                <li>
                  <strong>An assessment within 10 working days</strong>: real impact,
                  whether it can be exploited against a visitor, and what the fix
                  will be.
                </li>
                <li>
                  A fix shipped on a timescale matched to the severity, with the
                  deployment re-verified against the reported reproduction.
                </li>
                <li>
                  <strong>Credit where wanted</strong> — named in the release notes
                  or on this page if you would like that. No financial reward: this
                  is a one-person project with no budget for bounties, and it would
                  be misleading to imply otherwise.
                </li>
              </ol>
              <p>
                Reports are treated as urgent when they threaten visitor data,
                visitor safety, or the integrity of the site. There is no customer
                data on this site to steal — see the{" "}
                <Link href="/privacy">privacy notice</Link> — so the realistic worst case
                is defacement, phishing content served from this domain, or the site
                going down.
              </p>
            </>
          )
        },
        {
          id: "safe-harbor",
          heading: "Safe harbour",
          body: (
            <>
              <p>
                If you act in good faith inside the scope above, I will not
                pursue legal action over your research — no takedown notice, no
                breach-of-terms claim, no complaint to your host, school or
                employer. Good faith means: report before you publish, give a
                reasonable window to fix, do not access, change or copy data
                that is not yours (there should not be any), and stop if a test
                could affect the site's availability.
              </p>
              <p>
                Testing <strong>your own copy</strong> of this build locally is
                always in scope. Testing the live host is not, because there is
                no way to tell it apart from an attack and no way to keep real
                visitors unaffected.
              </p>
              <p>
                This safe harbour covers research that started under this
                policy even if the policy changes later. It is not a licence to
                test anyone else's systems, accounts or data, and it does not
                override the law: activity that is illegal regardless of
                authorisation stays illegal.
              </p>
            </>
          )
        },
        {
          id: "protections",
          heading: "What is already in place",
          body: (
            <ul>
              <li>
                <strong>Static by design.</strong> The site is pre-rendered HTML
                with no database, no admin panel, no login, no file upload and no
                runtime server. There is nothing on the server for an attacker to
                execute.
              </li>
              <li>
                <strong>HTTPS with HSTS</strong>, so a downgrade or interception
                attempt fails in the browser instead of quietly working.
              </li>
              <li>
                <strong>A Content-Security-Policy</strong> that forbids inline
                script from unknown sources, embeds and plugins outright, and pins
                every other resource type to this origin — with clickjacking,
                MIME-sniffing and referrer-leak protection alongside it.
              </li>
              <li>
                <strong>Input handling:</strong> the contact form strips control
                characters and caps field lengths before it composes an email, so
                pasted content cannot inject extra mail headers.
              </li>
              <li>
                <strong>Supply chain:</strong> dependencies are audited against
                the advisory database before every build, forced to patched
                versions where a fix exists, and the repository is scanned for
                leaked credentials and keys before release.
              </li>
            </ul>
          )
        },
        {
          id: "compromise",
          heading: "If you think the site has already been compromised",
          body: (
            <>
              <p>
                Treat it as an incident, not a mystery. Email the same address
                with what you saw — a screenshot, the URL, the time — and, if it
                is a defacement or phishing page, also report it to the host's
                abuse desk and to a phishing database such as PhishTank or
                Google Safe Browsing so visitors are warned elsewhere too.
              </p>
              <p>
                The response plan: take the site down or freeze it, rotate
                anything that could be involved, rebuild from a known-good commit,
                redeploy, verify the headers and content are correct, then tell
                anyone affected what happened. Timeline matters more than
                appearances — quiet fixes are how small compromises become
                permanent.
              </p>
            </>
          )
        }
      ]}
    />
  );
}