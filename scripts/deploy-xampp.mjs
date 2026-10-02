import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const xamppPath = "C:\\xampp\\htdocs\\portfolio";

console.log("=========================================");
console.log("🚀 Building Portfolio for XAMPP...");
console.log("=========================================\n");

// 1. Build with basePath = /portfolio
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: "/portfolio",
    },
  });
} catch (error) {
  console.error("❌ Build failed:", error);
  process.exit(1);
}

// 2. Ensure target folder exists
if (!fs.existsSync("C:\\xampp\\htdocs")) {
  console.error("❌ C:\\xampp\\htdocs not found! Please check your XAMPP installation.");
  process.exit(1);
}

if (!fs.existsSync(xamppPath)) {
  fs.mkdirSync(xamppPath, { recursive: true });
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

// Write .htaccess for Apache
const htaccessContent = `
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /portfolio/
  ErrorDocument 404 /portfolio/404.html
</IfModule>
`;
fs.writeFileSync(path.join(xamppPath, ".htaccess"), htaccessContent.trim());

console.log("\n=========================================");
console.log("✅ Successfully deployed to XAMPP!");
console.log("🌐 URL: http://localhost/portfolio");
console.log("👉 Make sure Apache is started in your XAMPP Control Panel.");
console.log("=========================================\n");
