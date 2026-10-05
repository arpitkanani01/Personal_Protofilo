import type { MetadataRoute } from "next";
import { legalLinks, projects } from "@/data/portfolio";

export const dynamic = "force-static";

/**
 * Every URL must match what is actually served. The origin comes from
 * NEXT_PUBLIC_SITE_URL (set at build time by deploy scripts); the path
 * prefix from NEXT_PUBLIC_BASE_PATH (e.g. "/portfolio" on XAMPP). The
 * trailing slash matches the site's `trailingSlash: true` export so
 * crawlers never hit a redirect.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

  const staticRoutes = ["", "/about", "/projects", "/services", "/contact"];
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);
  // Policy pages belong in the sitemap: they are pages, and a page nobody
  // can find is not much of a disclosure.
  const policyRoutes = legalLinks.map((link) => link.href);

  return [...staticRoutes, ...projectRoutes, ...policyRoutes].map((route) => ({
    url: `${base}${basePath}${route === "" ? "/" : `${route}/`}`,
    lastModified: new Date()
  }));
}
