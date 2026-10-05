# Security

Two things live in this file: the **disclosure policy** (the same text as the
site's `/security` page — keep them in sync) and the **hardening
playbook**: the free, step-by-step process that got this site to where it is,
so it can be repeated, audited or applied to another project.

Nothing here costs money. Everything here is either a code change, a free tool,
or a decision.

---

## 1. Disclosure policy (public)

**Report to:** the address on the contact page, `SECURITY` in the subject line.

**Machine-readable:** `/.well-known/security.txt` (Contact, Expires,
Preferred-Languages, Canonical, Policy) — regenerated on every build by
`scripts/render-htaccess.mjs`, so the mailbox and URL always match the site.

**Acknowledge within 2 working days. Assess within 10 working days.**

**In scope:** any page served from this domain, the build output, the
deployment process, the public repository, bundled dependencies and the server
configuration.

**Out of scope:** social engineering; automated scanning, port scanning or any
denial-of-service of the live host; anything requiring a pre-compromised host
or developer machine; missing headers on the http://localhost development copy;
unproven scanner output.

**No bug bounty.** This is a one-person project with no budget for one, and
pretending otherwise would be worse than saying nothing. Credit in the release
notes is offered instead.

If you believe the site has already been compromised: treat it as an incident —
report it to the host's abuse desk and to PhishTank or Google Safe Browsing as
well as to me. Timeline matters more than appearances.

---

## 2. Why this site is unusually low-risk to attack

The single most effective security decision was architectural, and it was made
before this document existed: **the site is a static export with no server-side
runtime.**

```
output: "export"     no Node server in production
no database          nothing to dump
no accounts          no credentials to steal
no uploads           nothing to execute
no third-party JS    no supply-chain code running on a visitor's page
```

That removes entire attack classes (SQL injection, RCE, session hijacking,
CSRF, IDOR, SSRF) by construction rather than by defence. Everything below is
about protecting what is left: the **host**, the **supply chain**, the
**visitor**, and the **legal surface**.

---

## 3. Playbook: not getting hacked

Ordered by payoff per unit of effort. Everything is free.

### Step 1 — Kill the "my website is on a shared host with PHP and MySQL" problem

If the site ever sits next to PHP, MySQL, phpMyAdmin, FileZilla and a mail
server, the host is the attack surface, not the site. On Apache:

- [x] `AllowOverride All` only on the folder you own, `AllowOverride None` everywhere else
- [x] `Options -Indexes` — never let Apache generate a file listing for you
- [x] `Options -ExecCGI -Includes` in any folder that will hold uploads
- [x] Never put a directory with secrets inside the document root; point at it with an alias outside it
- [x] Delete unused XAMPP apps (`phpinfo.php`, `dashboard`, `webalizer`, `phpmyadmin`) from a public host

### Step 2 — Say less about your server

```
ServerTokens Prod
ServerSignature Off
Header always unset X-Powered-By
```

Version strings are free reconnaissance: they tell an attacker exactly which
CVE list to check. Set the first two in `httpd.conf`; the third is in
[scripts/htaccess.template](scripts/htaccess.template) so it travels with the
site.

### Step 3 — HTTPS, then make it stick

The free path depends on the host:

- **Cloudflare free tier** — proxy a hostname, SSL/TLS set to *Full (strict)*.
  Costs nothing, hides your origin IP, gives you DDoS absorption for free.
- **cPanel / Plesk "Let's Encrypt"** — one click, auto-renews, costs nothing.
  Requires the host to point DNS at you and to not sit behind a CDN you don't control.
- **HSTS** — after HTTPS works, add
  `Strict-Transport-Security: max-age=63072000; includeSubDomains` so a browser
  refuses to ever go back to HTTP. Already in the template, gated on
  `env=HTTPS` so the local http://localhost copy is unaffected.
- Then uncomment the force-HTTPS rewrite block at the bottom of the template.

**Verify, do not assume:** `curl -I https://yourdomain/` must show the HSTS
header, and the browser URL bar must show the padlock on every page.

### Step 4 — Security headers (`scripts/htaccess.template`)

Verified on the running XAMPP instance:

| Header | Value | What it stops |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'` + explicit per-type sources | Injected script running; most XSS payloads die here |
| `X-Frame-Options` | `DENY` | Clickjacking |
| `X-Content-Type-Options` | `nosniff` | MIME sniffing turning a `.txt` into a script |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Full URLs leaking to LinkedIn/GitHub/WhatsApp |
| `Permissions-Policy` | everything denied | Camera, mic, geolocation, payment, USB — for you and for injected code |
| `Cross-Origin-Opener-Policy` | `same-origin` | Cross-origin window hijacking |
| `Cross-Origin-Resource-Policy` | `same-origin` | Other origins reading your assets |
| `Strict-Transport-Security` | 2 years (HTTPS only) | Downgrade and strip attacks |

Deliberate choices, so they are not undone by accident:

- **`'unsafe-inline'` in `script-src` is required**, not lazy. A static export
  cannot mint a per-request nonce (Next only does that while rendering
  dynamically), and the hydration bootstrap ships as inline `<script>`. The
  exposure is therefore bounded by "an attacker already got a string into the
  HTML", which the rest of the pipeline is designed to make impossible.
- **No `https:` wildcard in `script-src`/`style-src`.** One wildcard turns a
  CSP into decoration. `npm run security` fails the build if one appears.
- **No `upgrade-insecure-requests`** while the site is also served from
  http://localhost, where it would rewrite every relative asset to https and
  blank the page. Add it when the real host is HTTPS-only.

`public/_headers` carries an identical policy for Netlify/Cloudflare Pages, and
`npm run security` fails if the two ever drift apart.

**Where the headers come from.** `npm run build` ends with
`node scripts/render-htaccess.mjs`, which renders
[scripts/htaccess.template](scripts/htaccess.template) into `out/.htaccess`
using `NEXT_PUBLIC_BASE_PATH`. This matters: with `output: "export"` there is no
Next server in production to emit headers, so a build that does not produce the
file produces a site that silently serves without them. `npm run xampp` renders
the same template for the XAMPP mount point.

**Error pages.** Every HTTP error code a static site can emit has a branded,
self-contained page: 404 is a real Next route (`src/app/not-found.tsx` →
`out/404.html`), and 400/401/403/500/502/503 are rendered at build time from
[scripts/error-page.template.html](scripts/error-page.template.html) into
`out/errors/`. The `.htaccess` wires each code to its page with `ErrorDocument`,
so no failure mode — including the deliberate 403s on config files — falls back
to Apache's default error page, which leaks server version strings. `npm run
security` fails if a code loses either its page or its directive.

### Step 5 — Stop serving files that must never be public

The template denies dot-files and `.env`, `.key`, `.pem`, `.p12`, `.sql`,
`.bak`, `.log`, `.map`, `.tsbuildinfo`, `.sh`, `.mjs`, `.ts` plus
`package.json`, `package-lock.json` and `tsconfig.json`. Verified: a request
for `/.htaccess` returns **403**.

### Step 6 — Supply chain (this is how real sites actually get owned)

```bash
npm audit --omit=dev          # what ships to visitors
npm run security              # audit + secret scan + header + contrast checks
```

This repo had a live **high-severity advisory**: `next@15` shipped a nested
`postcss@8.4.31` with an XSS advisory (`GHSA-qx2v-qp2m-jg93`). `npm audit fix`
wanted to jump to `next@16` — a breaking major. The fix used instead was an
`overrides` entry pinning `postcss` to the patched `^8.5.28`, which resolved
the advisory with zero API change:

```json
"overrides": { "postcss": "$postcss" }
```

Re-run the audit after **every** `npm install`, and treat a high or critical as
a blocker. Free and automatic: Dependabot or Renovate (GitHub, free tier) will
open the pull request for you.

### Step 7 — Secrets

`npm run security` scans every tracked file **and the entire git history** for
AWS keys, GitHub/Slack/Stripe/OpenAI/SendGrid/npm tokens, private key blocks
and hardcoded credential assignments.

The rule that matters: **deleting a secret in a later commit does not unpublish
it.** If one ever lands in history, revoke it first (that is the part that
takes minutes and matters), *then* rewrite history. Revocation order is not
optional.

### Step 8 — Input handling

There is no server to attack, but there is a mailbox to attack. The contact form
composes a `mailto:` link, and `encodeURIComponent` alone is not enough: it
encodes a newline as `%0A`, and a mail client that decodes the subject before
building the SMTP conversation reads that as a *second header*. A pasted
multi-line "name" could otherwise append `Bcc:` to a message this site did not
author.

So [src/lib/sanitize.ts](src/lib/sanitize.ts) replaces line-break control
characters with spaces, deletes every other C0/C1 control character, folds CR
to LF in the body, collapses whitespace and caps every field (name 80, email
254, message 4000, subject 90) before anything reaches the URI. `maxLength` on
the inputs makes the limit visible to the visitor too.

The behaviour is pinned by [tests/sanitize.test.ts](tests/sanitize.test.ts),
run with `npm test` on Node's built-in test runner — no framework, no install.
Ten assertions cover the injection shape, bare CR and bare LF, NUL, length
caps, body line breaks and blank-line collapsing.

### Step 9 — Deprecation, backups, restore

- Keep the framework current: a site still on a two-year-old major has known,
  published, unpatched issues in its renderer.
- **Backup = git.** Tag a release (`git tag vYYYY-MM-DD`) and push. For a static
  site the entire production artefact is reproducible from the repository, which
  is also the incident-response tool: revert to the last good tag, rebuild,
  redeploy, verify.
- Keep the hosting control panel password in a password manager, with 2FA on
  the domain registrar and the host. Account takeover is a far more common
  route to a defaced site than any vulnerability in a portfolio.

### Step 10 — Verify what you shipped (this is the step people skip)

```bash
npm run verify        # typecheck + tests + security gate + production build
npm run xampp         # build + deploy + install the hardened .htaccess
curl -I http://localhost/portfolio/     # are the headers really being sent?
```

`npm run verify` is the gate that should run before every deploy:
`tsc --noEmit`, then the sanitiser tests, then the security gate, then the
production build. (The pre-existing `npm run lint` is left alone — with no
ESLint config in the repo `next lint` opens an interactive setup prompt, so it
cannot be part of an automated chain until a config is committed.)

**Known local build flake.** On this Windows machine a build that reuses an
existing `.next` intermittently fails inside Next itself, with
`ENOENT … rename '.next/export/500.html'` or a truncated-JSON error during
"Collecting static pages", typically on two builds back to back. It is a
filesystem/AV lock race on Next's internal temp files, not a code fault: the
identical source builds cleanly every time from a clean `.next`. The remedy is
`npm run clean && npm run build`. The gate is deliberately left strict — it
reports the failure instead of hiding it.

Run against the running Apache, this is what came back:

```
HTTP/1.1 200 OK
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
...
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; ...
Cache-Control: no-cache, must-revalidate
```

Then load the page with DevTools open and confirm **zero console messages** and
**no third-party requests in the Network tab**. A CSP that breaks the site is
worse than no CSP, because it is invisible until you look.

---

## 4. Playbook: not getting sued

Legal exposure for a small website is mostly not "hacking". It is four
ordinary things, and all four are cheap to fix.

### Step 1 — Publish the pages that do not exist to hurt you

A missing policy page is not by itself illegal everywhere, but it removes the
defence of "we published it and nobody read it" and it removes the only way to
*discharge* a legal obligation to visitors. Free, and each is now a real page
rather than a paragraph in a template:

| Page | Why it matters |
| --- | --- |
| [/privacy](src/app/privacy/page.tsx) | DPDP Act 2023 (India), GDPR (EU), CCPA/CPRA (California). Written to match what the code actually does — verified: zero cookies, zero storage, zero third-party requests |
| [/terms](src/app/terms/page.tsx) | Liability limit, no-warranty, acceptable use, IP licence, governing law |
| [/cookies](src/app/cookies/page.tsx) | States the position and, unusually, tells the reader **how to verify it** in DevTools |
| [/copyright](src/app/copyright/page.tsx) | Ownership, third-party assets, a working takedown process, and the **no-endorsement/no-affiliation** statement (the cheapest defence against an implied-endorsement or impersonation claim, including s.66E of the IPC and s.9 of the IT Act) |
| [/accessibility](src/app/accessibility/page.tsx) | The ADA complaint procedure, with response deadlines and an external escalation route stated up front |
| [/security](src/app/security/page.tsx) | Disclosure route — stops researchers probing blind and gives users a channel |

The single most effective thing in this section: **because this site collects
nothing, it needs no consent banner.** Consent obligations attach to
non-essential cookies and tracking. Eliminating tracking eliminated the entire
class of problem, rather than documenting it.

Two things to be honest about:

- These pages are **information, not legal advice**, and each says so. If the
  site ever takes payments, has accounts or handles customer data, get a lawyer
  in your jurisdiction to review them.
- The accessibility claim is WCAG 2.2 AA **designed and self-tested**, not
  externally audited. The statement says exactly that.

### Step 2 — Accessibility is the largest single litigation risk on a small site

ADA website suits are the most common web-related legal action against US small
businesses, and almost all of them turn on the same handful of failures. What
was actually found and fixed here:

| WCAG SC | Finding | Fix |
| --- | --- | --- |
| 1.4.3 Contrast (AA) | `--color-faint` was **3.49:1** against its darkest surface — it is used on 9–11px labels | Re-tuned to 4.6:1 in both themes |
| 1.4.3 Contrast (AA) | Light-theme ember `#d9431c` was **3.34:1** on `--color-ink-3`, used for small label text | Re-tuned to `#bd2700`, 4.6:1 on every light surface |
| 2.4.7 Focus Visible | `focus:outline-none` on the contact inputs deleted the global focus ring | Removed — the 2px ember outline applies to inputs too |
| 2.3.3 / 2.2.2 Animation | Marquee, parallax field, custom cursor, smooth scroll | All collapse under `prefers-reduced-motion` |

`npm run security` now re-computes every text token against every surface in
both themes and fails below 4.5:1, so the palette cannot silently regress.
Verified both directions: it passes the fixed values and fails the original
3.49:1 one.

### Step 3 — Do not overstate what you are

The most reliable way to be sued for a small site is to make a claim that turns
out to be untrue:

- Case studies: say what you built, not what the client earned. No revenue
  figures you cannot evidence.
- `statistics`: "5+ happy clients" and "100% satisfaction" are marketing
  claims. They are unverifiable and, under the Consumer Protection Act 2019 /
  FTC rules, unverifiable claims about your own business are the problem. Keep
  them if they are true; expect to be able to evidence them.
- Never imply a client, employer or open-source project endorses you. The
  copyright page states the opposite, explicitly.
- Say "not professional advice" wherever you publish technical guidance.

### Step 4 — Keep the record

- Version every policy change in git, so "what did this page say on the day of
  the incident" is answerable. This is why the policy pages say the history can
  be produced from the repository.
- Keep the deployment date and the last audit date. An unanswered
  accessibility complaint is a bigger problem than a known small gap with a
  stated fix date.

---

## 5. Free tools worth knowing exist

| Tool | What it does | Cost |
| --- | --- | --- |
| `npm audit` / Dependabot | known CVEs in shipped dependencies | free |
| `npm run security` (this repo) | audit + secret scan + header/CSP parity + contrast | free, local |
| Cloudflare free tier | HTTPS, DDoS absorption, hides origin IP | free tier |
| GitHub secret scanning + push protection | blocks credentials before they land | free on public repos |
| W3C Nu HTML Checker | HTML validity, incl. WCAG technique errors | free |
| axe DevTools / Lighthouse | automated accessibility audit in the browser | free |
| PageSpeed Insights | Core Web Vitals | free |
| Wappalyzer / SecurityHeaders.com | see what the world can see about your site | free |

## 6. Known gaps, stated plainly

- The **password** and **mailing address** published on the site are public by
  design. Anyone can scrape them; no technical control changes that. A relay
  address for public contact would reduce spam — a judgement call, not a
  security fix.
- HTTPS and HSTS are configured and verified on the local XAMPP instance; the
  real host must be switched to TLS for the HSTS header to take effect
  (browsers ignore HSTS over plain HTTP — by design).
- The accessibility claim is self-assessed, not externally audited.
- `X-XSS-Protection: 0` is deliberate: the legacy auditor is harmful on modern
  browsers and the CSP is the real control.