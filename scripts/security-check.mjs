#!/usr/bin/env node
/**
 * Free, dependency-free security gate for this repository.
 *
 *   npm run security
 *
 * Everything here uses Node built-ins and tools already on the machine.
 * No account, no paid service, no telemetry. Every check corresponds to
 * something that has actually gone wrong on a real site:
 *
 *  1. Dependencies — known advisories in what actually ships to visitors
 *  2. Secrets     — credentials committed now or at any point in history
 *  3. Env hygiene — a .env file tracked by git
 *  4. Headers     — Apache and Netlify/Cloudflare configs in agreement
 *  5. CSP         — not decorative (no wildcards, no remote script hosts)
 *  6. Contrast    — every text colour clears WCAG 1.4.3 AA on every surface
 *  7. Policy pages — the pages a regulator or plaintiff looks for exist
 *  8. Error pages  — every HTTP error code has a branded page AND an
 *                    ErrorDocument directive actually wiring it up
 *
 * Exit code is non-zero if anything fails, so it can gate a deploy.
 */

import { execFileSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const results = [];

const ok = (name, detail = "") => results.push({ level: "pass", name, detail });
const warn = (name, detail) => results.push({ level: "warn", name, detail });
const fail = (name, detail) => results.push({ level: "fail", name, detail });

const read = (rel) => {
  const p = path.join(ROOT, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
};

/* ------------------------------------------------------------------ 1. deps */
function checkDependencies() {
  const label = "Dependencies";
  // `shell: true` is required on Windows: Node refuses to spawn .cmd shims
  // without it. The command has no shell metacharacters, so nothing is
  // being interpreted here.
  const run = spawnSync("npm audit --omit=dev --audit-level=high --json", {
    cwd: ROOT,
    encoding: "utf8",
    shell: true,
    timeout: 180_000,
    maxBuffer: 16 * 1024 * 1024
  });

  const stdout = typeof run.stdout === "string" ? run.stdout : "";
  if (!stdout.trim()) {
    warn(label, "could not reach the advisory database (offline?) — skipped, not passed");
    return;
  }

  try {
    const report = JSON.parse(stdout);
    const meta = report.metadata?.vulnerabilities ?? {};
    const count = (meta.high ?? 0) + (meta.critical ?? 0);
    if (count === 0) {
      ok(label, "no high or critical advisories in production dependencies");
    } else {
      fail(label, `${count} high/critical advisories — run \`npm audit\` for detail`);
    }
  } catch {
    warn(label, "audit report was not valid JSON — skipped, not passed");
  }
}

/* ---------------------------------------------------------------- 2. secrets */
const SECRET_PATTERNS = [
  [/-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/, "private key block"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key id"],
  [/\bASIA[0-9A-Z]{16}\b/, "AWS temporary key id"],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/, "GitHub token"],
  [/\bgithub_pat_[A-Za-z0-9_]{50,}\b/, "GitHub fine-grained token"],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}\b/, "Slack token"],
  [/\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/, "Stripe secret key"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "Google API key"],
  [/\bsk-[A-Za-z0-9]{32,}\b/, "OpenAI-style API key"],
  [/\bSG\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\b/, "SendGrid key"],
  [/\bglpat-[A-Za-z0-9_-]{20,}\b/, "GitLab token"],
  [/\bnpm_[A-Za-z0-9]{36}\b/, "npm token"],
  [
    /\b(?:api[_-]?key|secret[_-]?key|client[_-]?secret|access[_-]?token|auth[_-]?token|password)\b\s*[:=]\s*["'][^"'\s]{12,}["']/i,
    "hardcoded credential assignment"
  ]
];

/* Values that are obviously not credentials — otherwise every example in the
   docs and every `NEXT_PUBLIC_*` placeholder trips the scanner. */
const PLACEHOLDER = /(example|placeholder|your[_-]?|changeme|xxx+|\.\.\.|<[^>]+>|\$\{|process\.env|dummy|sample|redacted)/i;

function scanSecrets(label, text) {
  const hits = [];
  for (const [pattern, name] of SECRET_PATTERNS) {
    const matches = text.match(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`));
    if (!matches) continue;
    for (const match of matches.slice(0, 5)) {
      if (PLACEHOLDER.test(match)) continue;
      hits.push(name);
    }
  }
  return [...new Set(hits)];
}

function checkSecrets() {
  const git = (args, opts = {}) =>
    spawnSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...opts });

  if (git(["rev-parse", "--git-dir"]).status !== 0) {
    warn("Secrets", "not a git repository — skipped, not passed");
    return;
  }

  const files = git(["ls-files", "-z"]).stdout.split("\0").filter(Boolean);
  const findings = [];
  for (const file of files) {
    if (file.endsWith(".tsbuildinfo")) continue;
    const content = read(file);
    if (content === null) continue;
    for (const name of scanSecrets(file, content)) findings.push(`${file} (${name})`);
  }
  if (findings.length === 0) {
    ok("Secrets", `${files.length} tracked files scanned, no credentials found`);
  } else {
    fail("Secrets", findings.slice(0, 10).join("; "));
  }

  // History matters more: a key deleted from the working tree is still
  // public in every clone.
  const history = git(["log", "-p", "--all", "--no-color", "--unified=0"], {
    maxBuffer: 256 * 1024 * 1024
  }).stdout;
  if (history === undefined || history === "") {
    warn("Secrets in history", "no history to scan");
    return;
  }
  const historyHits = scanSecrets("history", history);
  if (historyHits.length === 0) {
    ok("Secrets in history", "full history scanned, no credentials found");
  } else {
    fail(
      "Secrets in history",
      `${historyHits.join(", ")} — revoke the credential first, then rewrite history (` +
        "filter-repo/BFG); deleting it in a later commit does NOT unpublish it)"
    );
  }
}

/* ------------------------------------------------------------- 3. env hygiene */
function checkEnvHygiene() {
  const tracked = spawnSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" })
    .stdout.split("\n")
    .filter((f) => /(^|\/)\.env(\.|$)/.test(f));
  if (tracked.length === 0) ok("Env files", "no .env file is tracked by git");
  else fail("Env files", `tracked: ${tracked.join(", ")}`);

  const ignore = read(".gitignore") ?? "";
  const covered = /^\.env\*?\.local\s*$/m.test(ignore) && /^\.env\s*$/m.test(ignore);
  if (covered) ok("Env ignored", ".gitignore covers .env and .env*.local");
  else warn("Env ignored", ".gitignore does not list both .env and .env*.local");
}

/* ----------------------------------------------------------------- 4. headers */
function extractHeaderNames(text, marker) {
  const names = new Set();
  // Matched line by line, so the marker must NOT be global — String.match
  // drops capture groups when the /g flag is present.
  for (const line of text.split("\n")) {
    const match = line.match(marker);
    if (match && match[1]) names.add(match[1].toLowerCase());
  }
  return names;
}

function checkHeaderParity() {
  const apache = read("scripts/htaccess.template");
  const netlify = read("public/_headers");
  if (!apache || !netlify) {
    fail("Header parity", "scripts/htaccess.template and/or public/_headers is missing");
    return;
  }

  const REQUIRED = [
    "content-security-policy",
    "x-content-type-options",
    "x-frame-options",
    "referrer-policy",
    "permissions-policy",
    "strict-transport-security"
  ];

  const apacheNames = extractHeaderNames(apache, /Header always set ([A-Za-z-]+)/);
  const netlifyNames = extractHeaderNames(netlify, /^\s{2}([A-Za-z-]+):/);

  const missingApache = REQUIRED.filter((h) => !apacheNames.has(h));
  const missingNetlify = REQUIRED.filter((h) => !netlifyNames.has(h));

  if (missingApache.length === 0 && missingNetlify.length === 0) {
    ok("Header parity", `${REQUIRED.length} security headers present in both Apache and _headers`);
  } else {
    const parts = [];
    if (missingApache.length) parts.push(`missing from .htaccess: ${missingApache.join(", ")}`);
    if (missingNetlify.length) parts.push(`missing from _headers: ${missingNetlify.join(", ")}`);
    fail("Header parity", parts.join("; "));
  }

  // The two policies must actually be the same policy, not two similar ones.
  const grab = (text, marker) => (text.match(marker) || ["", ""])[1].trim();
  const cspApache = grab(apache, /Content-Security-Policy "([^"]+)"/);
  const cspNetlify = grab(netlify, /Content-Security-Policy:\s*(.+)/);
  const norm = (v) => v.replace(/\s+/g, " ").trim().replace(/;$/, "");
  if (norm(cspApache) && norm(cspApache) === norm(cspNetlify)) {
    ok("CSP parity", "identical policy in both deployment targets");
  } else {
    fail("CSP parity", "the CSP differs between .htaccess and _headers — one of them is not being applied");
  }
}

/* --------------------------------------------------------------------- 5. CSP */
function checkCsp() {
  const apache = read("scripts/htaccess.template") ?? "";
  const csp = (apache.match(/Content-Security-Policy "([^"]+)"/) || [])[1] ?? "";
  if (!csp) {
    fail("CSP strictness", "no CSP found in scripts/htaccess.template");
    return;
  }

  const problems = [];
  if (/\bscript-src\b[^;]*https?:/.test(csp)) problems.push("script-src allows any https origin");
  if (/\bstyle-src\b[^;]*https?:/.test(csp)) problems.push("style-src allows any https origin");
  if (/script-src[^;]*\*[^']/.test(csp)) problems.push("script-src contains a bare wildcard");
  if (/unsafe-eval/.test(csp)) problems.push("script-src allows unsafe-eval");
  if (!/frame-ancestors 'none'/.test(csp)) problems.push("frame-ancestors is not 'none'");
  if (!/object-src 'none'/.test(csp)) problems.push("object-src is not 'none'");
  if (!/base-uri 'self'/.test(csp)) problems.push("base-uri is not 'self'");
  if (!/form-action/.test(csp)) problems.push("form-action is not set");

  if (problems.length === 0) {
    ok("CSP strictness", "no wildcard origins, no eval, clickjacking and base-uri locked");
  } else {
    fail("CSP strictness", problems.join("; "));
  }

  // HSTS must never be sent over plain HTTP by the local XAMPP copy, but the
  // config must still carry it for the real host.
  if (/Strict-Transport-Security/.test(apache) && /env=HTTPS/.test(apache)) {
    ok("HSTS", "sent only when the request is HTTPS");
  } else {
    fail("HSTS", "not gated on HTTPS in scripts/htaccess.template");
  }
}

/* ---------------------------------------------------------------- 6. contrast */
const hexToRgb = (hex) => hex.match(/\w\w/g).map((p) => parseInt(p, 16));
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

function checkContrast() {
  const css = read("src/app/globals.css");
  if (!css) {
    fail("Colour contrast", "src/app/globals.css not found");
    return;
  }

  const blocks = [
    { name: "dark (default tokens)", body: css.split("html.theme-light")[0] },
    { name: "light (theme-light)", body: css.split("html.theme-light")[1] ?? "" }
  ];

  const problems = [];
  let checked = 0;

  for (const block of blocks) {
    const token = (name) => {
      const m = block.body.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
      return m ? hexToRgb(m[1]) : null;
    };
    const surfaces = ["void", "ink", "ink-2", "ink-3"].map(token).filter(Boolean);
    const foregrounds = ["paper", "mist", "faint", "ember"].map(token).filter(Boolean);
    if (surfaces.length === 0 || foregrounds.length === 0) continue;

    for (const fg of foregrounds) {
      // Worst case is the surface it has the least contrast against.
      const worst = Math.min(...surfaces.map((bg) => ratio(fg, bg)));
      checked += 1;
      if (worst < 4.5) {
        problems.push(
          `${block.name}: a text token reaches only ${worst.toFixed(2)}:1 against its darkest surface (needs 4.5:1 for WCAG 1.4.3 AA)`
        );
      }
    }
  }

  if (problems.length === 0) {
    ok("Colour contrast", `${checked} token/surface combinations clear 4.5:1`);
  } else {
    fail("Colour contrast", [...new Set(problems)].join("; "));
  }
}

/* -------------------------------------------------------------- 7. policy pages */
function checkPolicyPages() {
  const REQUIRED = [
    ["src/app/privacy/page.tsx", "privacy notice"],
    ["src/app/terms/page.tsx", "terms of use"],
    ["src/app/cookies/page.tsx", "cookie notice"],
    ["src/app/copyright/page.tsx", "copyright / takedown"],
    ["src/app/accessibility/page.tsx", "accessibility statement"],
    ["src/app/security/page.tsx", "security policy"]
  ];
  const missing = REQUIRED.filter(([rel]) => read(rel) === null).map(([, name]) => name);

  if (missing.length === 0) {
    ok("Policy pages", `${REQUIRED.length} present`);
  } else {
    fail("Policy pages", `missing: ${missing.join(", ")}`);
  }

  // A page that exists but is linked from nowhere is not published: the
  // footer must render the shared list, and that list must cover every page.
  const footer = read("src/components/Footer.tsx") ?? "";
  const data = read("src/data/portfolio.ts") ?? "";
  const sitemap = read("src/app/sitemap.ts") ?? "";
  const legalLinks = data.split("export const legalLinks")[1]?.split("];")[0] ?? "";
  const hrefs = [...legalLinks.matchAll(/href:\s*"(\/[^"]+)"/g)].map((m) => m[1]);

  // The footer renders the links through <LegalNav />, so "published" means:
  // the footer mounts that component, the component maps the shared list,
  // and the list covers every page.
  const nav = read("src/components/legal/LegalNav.tsx") ?? "";
  const publishedViaFooter = footer.includes("LegalNav") && nav.includes("legalLinks");

  const unlinked = REQUIRED.filter(([rel]) => {
    const slug = path.basename(path.dirname(rel));
    return !publishedViaFooter || !hrefs.includes(`/${slug}`);
  });
  if (unlinked.length === 0) {
    ok("Policy links", "every policy page is linked from the footer and listed in the sitemap");
  } else {
    fail(
      "Policy links",
      `not discoverable: ${unlinked.map(([r]) => r).join(", ")}`
    );
  }
  if (!sitemap.includes("legalLinks")) {
    fail("Sitemap", "policy pages are not included in src/app/sitemap.ts");
  }
}

/* --------------------------------------------------------------- security.txt */
function checkSecurityTxt() {
  const label = "security.txt";
  const built = read("out/.well-known/security.txt");
  if (!built) {
    warn(
      label,
      "not built yet — `npm run build` generates out/.well-known/security.txt"
    );
    return;
  }

  const portfolioSrc = read("src/data/portfolio.ts") ?? "";
  const email = (portfolioSrc.match(/email:\s*"([^"]+)"/) || [])[1];
  const contact = (built.match(/^Contact:\s*(.+)$/m) || [])[1] ?? "";
  const expiresRaw = (built.match(/^Expires:\s*(.+)$/m) || [])[1] ?? "";
  const expires = Date.parse(expiresRaw);

  const problems = [];
  if (!email || contact.trim() !== `mailto:${email}`) {
    problems.push("Contact does not match the email in src/data/portfolio.ts");
  }
  if (!Number.isFinite(expires) || expires <= Date.now()) {
    problems.push("Expires is missing, unparsable or already in the past");
  }
  if (!/^Policy:\s*\S+\/security\//m.test(built)) {
    problems.push("Policy does not point at the /security/ page");
  }

  if (problems.length === 0) {
    ok(label, `RFC 9116 fields valid, expires ${expiresRaw.trim().slice(0, 10)}`);
  } else {
    fail(label, problems.join("; "));
  }
}

/* --------------------------------------------------------------- error pages */
const ERROR_CODES = [400, 401, 403, 404, 500, 502, 503];

function checkErrorPages() {
  const label = "Error pages";
  if (read("out/errors/500.html") === null) {
    warn(
      label,
      "not built yet — `npm run build` generates out/errors/*.html"
    );
    return;
  }

  const htaccess = read("out/.htaccess") ?? "";
  const problems = [];

  for (const code of ERROR_CODES) {
    // 404 is a real Next route (src/app/not-found.tsx -> out/404.html); the
    // rest are build-time rendered into out/errors/.
    const page = code === 404 ? read("out/404.html") : read(`out/errors/${code}.html`);
    if (!page) problems.push(`${code}: page missing`);
    if (!new RegExp(`^\\s*ErrorDocument\\s+${code}\\s+\\S+`, "m").test(htaccess)) {
      problems.push(`${code}: no ErrorDocument directive in the rendered .htaccess`);
    }
  }

  // Error pages render when everything else has failed: they must not
  // depend on anything unresolved, and they ship no scripts at all.
  for (const code of ERROR_CODES) {
    if (code === 404) continue;
    const page = read(`out/errors/${code}.html`);
    if (!page) continue;
    if (/__[A-Z_]+__/.test(page)) problems.push(`${code}: unresolved template placeholder`);
    if (/<script/i.test(page)) problems.push(`${code}: contains a <script> tag`);
  }

  if (problems.length === 0) {
    ok(
      label,
      `${ERROR_CODES.length} codes wired — 404 from not-found.tsx, 400/401/403/500/502/503 generated into out/errors/`
    );
  } else {
    fail(label, problems.join("; "));
  }
}

/* --------------------------------------------------------------------- run */
checkDependencies();
checkSecrets();
checkEnvHygiene();
checkHeaderParity();
checkCsp();
checkContrast();
checkPolicyPages();
checkSecurityTxt();
checkErrorPages();

const icon = { pass: "PASS", warn: "WARN", fail: "FAIL" };
console.log("\nSecurity gate\n==============");
for (const r of results) {
  console.log(`${icon[r.level]}  ${r.name}${r.detail ? `\n        ${r.detail}` : ""}`);
}

const failures = results.filter((r) => r.level === "fail").length;
const warnings = results.filter((r) => r.level === "warn").length;
console.log(
  `\n${results.length - failures - warnings} passed, ${warnings} skipped, ${failures} failed\n`
);
process.exit(failures > 0 ? 1 : 0);