import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const xamppPath = "C:\\xampp\\htdocs\\portfolio";

/*
 * Mount point inside Apache's document root. Keep in sync with
 * NEXT_PUBLIC_BASE_PATH below — it is what every link, the sitemap and the
 * ErrorDocument in .htaccess are built around.
 */
const BASE_PATH = "/portfolio";

/*
 * Extensions the build is allowed to own. Anything in the target folder that
 * does not match was left over from a previous build (a page you renamed or
 * deleted) and is removed — including inside subdirectories — so an old page
 * can never keep answering with content you thought you had taken down.
 * Empty directories left behind are pruned too.
 *
 * Set XAMPP_CLEAN=0 to skip removal.
 */
const MANAGED_EXTENSIONS = new Set([
  ".html", ".css", ".js", ".txt", ".xml", ".json", ".webmanifest",
  ".png", ".jpg", ".jpeg", ".svg", ".webp", ".avif", ".gif", ".ico",
  ".woff", ".woff2", ".map"
]);

console.log("=========================================");
console.log("🚀 Building Portfolio for XAMPP...");
console.log("=========================================\n");

// 1. Build with basePath = /portfolio and a real origin so sitemap.xml,
//    robots.txt and the og:image URL all point at the deployed address.
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: BASE_PATH,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost",
    },
  });
} catch (error) {
  console.error("❌ Build failed:", error);
  process.exit(1);
}

// 2. Render the build-time server artifacts (.htaccess + security.txt +
//    branded error pages) into out/ with the same origin and base path the
//    pages were built with.
//    This must run here and not only inside `npm run build`, because this
//    script invokes `next build` directly — skipping it would let the
//    public/ folder's copy of security.txt (or its absence) win.
try {
  execSync("node scripts/render-htaccess.mjs", {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: BASE_PATH,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost",
    },
  });
} catch (error) {
  console.error("❌ Rendering server artifacts failed:", error);
  process.exit(1);
}

// 3. Render the hardened Apache config for the deployment target. Security
//    headers only work if the server sends them, and with `output: "export"`
//    there is no Next server left to do it — this file is the only place
//    they can come from.
const htaccessSource = fs.readFileSync(
  path.join(import.meta.dirname, "htaccess.template"),
  "utf8"
);
const htaccess = htaccessSource
  .replaceAll("__BASE_PATH__", BASE_PATH)
  .trim();

if (htaccess.includes("__BASE_PATH__")) {
  console.error("❌ .htaccess template still contains an unresolved placeholder.");
  process.exit(1);
}

// Keep the build output self-sufficient: `out/` served by any Apache is
// hardened without needing this script to run again.
fs.writeFileSync(path.join(process.cwd(), "out", ".htaccess"), htaccess);

// 4. Ensure target folder exists
if (!fs.existsSync("C:\\xampp\\htdocs")) {
  console.error("❌ C:\\xampp\\htdocs not found! Please check your XAMPP installation.");
  process.exit(1);
}

if (!fs.existsSync(xamppPath)) {
  fs.mkdirSync(xamppPath, { recursive: true });
}

// 5. Install the config in the deployment target and remove stale output
//    from previous builds, so a page you deleted stops answering.
fs.writeFileSync(path.join(xamppPath, ".htaccess"), htaccess);

if (process.env.XAMPP_CLEAN !== "0") {
  const removed = [];
  const prune = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        prune(full);
        if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
        continue;
      }
      if (entry.name === ".htaccess") continue;
      if (!MANAGED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue;
      fs.unlinkSync(full);
      removed.push(path.relative(xamppPath, full));
    }
  };
  prune(xamppPath);
  if (removed.length) {
    console.log(`\n🧹 Removed ${removed.length} stale file(s) from the previous build.`);
  }
}

console.log(`\n📁 Copying static files to ${xamppPath}...`);

// Recursive copy function
function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from).forEach((element) => {
    const stat = fs.lstatSync(path.join(from, element));
    if (stat.isFile()) {
      fs.copyFileSync(path.join(from, element), path.join(to, element));
    } else if (stat.isDirectory()) {
      copyFolderSync(path.join(from, element), path.join(to, element));
    }
  });
}

copyFolderSync(path.join(process.cwd(), "out"), xamppPath);

console.log("\n=========================================");
console.log("✅ Successfully deployed to XAMPP!");
console.log("🌐 URL: http://localhost/portfolio");
console.log("🔒 Security headers written to .htaccess (CSP, frame, referrer,");
console.log("   permissions-policy, HSTS on HTTPS, file access denied).");
console.log("👉 Make sure Apache is started in your XAMPP Control Panel.");
console.log("=========================================\n");