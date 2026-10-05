/**
 * Renders scripts/htaccess.template into the build output.
 *
 * Wired into `npm run build`, because with `output: "export"` the security
 * headers have no other possible source: there is no Next server left in
 * production to emit them. A build that does not produce the .htaccess
 * produces a site that silently serves without them.
 *
 * The mount point comes from NEXT_PUBLIC_BASE_PATH, the same variable the
 * build used for links and the sitemap.
 */

import fs from "node:fs";
import path from "node:path";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
const outDir = path.join(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.error("✖ out/ not found — run `next build` first.");
  process.exit(1);
}

const template = fs.readFileSync(
  path.join(import.meta.dirname, "htaccess.template"),
  "utf8"
);

const rendered = template.replaceAll("__BASE_PATH__", basePath).trim();

if (rendered.includes("__BASE_PATH__")) {
  console.error("✖ unresolved placeholder left in .htaccess — template is broken.");
  process.exit(1);
}

fs.writeFileSync(path.join(outDir, ".htaccess"), rendered);
console.log(`✔ .htaccess written to out/ (base path: ${basePath || "/"})`);

/* --- .well-known/security.txt (RFC 9116) --------------------------------
 * Generated here rather than dropped in public/ because two of its fields
 * are build-time facts: the contact mailbox (single source of truth is
 * src/data/portfolio.ts) and the absolute site URL (NEXT_PUBLIC_SITE_URL +
 * NEXT_PUBLIC_BASE_PATH). A static file could not know either, and a
 * relative Policy URI would break under the XAMPP base path.
 *
 * `Expires` is deliberately now + 1 year, so the file renews itself on
 * every build instead of silently going stale. */
const portfolioSrc = fs.readFileSync(
  path.join(process.cwd(), "src", "data", "portfolio.ts"),
  "utf8"
);
const contactEmail = (portfolioSrc.match(/email:\s*"([^"]+)"/) || [])[1];
if (!contactEmail) {
  console.error("✖ could not read the contact email from src/data/portfolio.ts");
  process.exit(1);
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost").replace(/\/+$/, "");
const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
  .toISOString()
  .replace(/\.\d{3}Z$/, "Z");

const securityTxt = [
  `Contact: mailto:${contactEmail}`,
  `Expires: ${expires}`,
  `Preferred-Languages: en`,
  `Canonical: ${siteUrl}${basePath}/.well-known/security.txt`,
  `Policy: ${siteUrl}${basePath}/security/`,
  ""
].join("\n");

fs.mkdirSync(path.join(outDir, ".well-known"), { recursive: true });
fs.writeFileSync(path.join(outDir, ".well-known", "security.txt"), securityTxt);
console.log(`✔ .well-known/security.txt written to out/ (expires ${expires.slice(0, 10)})`);

/* --- Branded error pages (400/401/403/500/502/503) -----------------------
 * Generated at build time rather than dropped in public/ so every page can
 * carry the right status code, message and contact link without six files
 * drifting apart. 404 is not here: it is a real Next route
 * (src/app/not-found.tsx) exported as out/404.html and wired separately in
 * the .htaccess template.
 *
 * These pages render when the site itself has failed, so they are fully
 * self-contained: no JS, no external assets. See error-page.template.html.
 */
const ownerName = (portfolioSrc.match(/name:\s*"([^"]+)"/) || [])[1] ?? "this site";

const errorPages = [
  {
    code: 400,
    label: "Bad Request",
    headline: "That request <em>didn\u2019t</em> make sense.",
    message:
      "The server couldn\u2019t understand the request — usually a malformed URL or a corrupted link. Retype the address, or start again from the homepage.",
    contact: false
  },
  {
    code: 401,
    label: "Unauthorized",
    headline: "This page is <em>locked</em>.",
    message:
      "This resource needs credentials this site doesn\u2019t hand out. If a link led you here expecting private content, that content isn\u2019t publicly available.",
    contact: false
  },
  {
    code: 403,
    label: "Forbidden",
    headline: "You can\u2019t <em>view</em> this.",
    message:
      "The server understood the request but won\u2019t serve it. On this site that is usually intentional — configuration files, build metadata and internal assets are kept off the public web on purpose.",
    contact: false
  },
  {
    code: 500,
    label: "Internal Server Error",
    headline: "Something broke on <em>my</em> end.",
    message:
      "The server hit an unexpected condition and couldn\u2019t finish the request. The rest of the site is almost certainly fine — try again, and if it keeps happening, tell me.",
    contact: true
  },
  {
    code: 502,
    label: "Bad Gateway",
    headline: "The connection <em>stalled</em>.",
    message:
      "The server was acting as a gateway and got an invalid answer from upstream. Nothing you did caused this — retrying usually clears it.",
    contact: true
  },
  {
    code: 503,
    label: "Service Unavailable",
    headline: "Back in a <em>moment</em>.",
    message:
      "The server is temporarily unable to handle the request — normally maintenance or a traffic spike. It should be back shortly; try again in a minute.",
    contact: true
  }
];

const errorTpl = fs.readFileSync(
  path.join(import.meta.dirname, "error-page.template.html"),
  "utf8"
);

fs.mkdirSync(path.join(outDir, "errors"), { recursive: true });
for (const page of errorPages) {
  const contactBlock =
    page.contact && contactEmail
      ? `<a class="quiet" href="mailto:${contactEmail}?subject=Site%20error%20${page.code}">Report it: ${contactEmail}</a>`
      : "";
  const html = errorTpl
    .replaceAll("__CODE__", String(page.code))
    .replaceAll("__LABEL__", page.label)
    .replaceAll("__HEADLINE__", page.headline)
    .replaceAll("__MESSAGE__", page.message)
    .replaceAll("__OWNER__", ownerName)
    .replaceAll("__BASE_PATH__", basePath)
    .replaceAll("__CONTACT_BLOCK__", contactBlock);
  if (/__[A-Z_]+__/.test(html)) {
    console.error(`✖ unresolved placeholder left in errors/${page.code}.html — template is broken.`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(outDir, "errors", `${page.code}.html`), html);
}
console.log(`✔ ${errorPages.length} branded error pages written to out/errors/`);