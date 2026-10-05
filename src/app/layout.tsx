import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/nav/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { PageField } from "@/components/visual/PageField";
import { personalInfo } from "@/data/portfolio";

/**
 * Theme switch — white is the permanent theme; the Warm Ink dark look
 * remains available for comparison via NEXT_PUBLIC_THEME=dark (e.g. in
 * `.env.local`). Everything is driven by CSS variable overrides (see
 * html.theme-light in globals.css), so no component changes.
 */
const THEME = (process.env.NEXT_PUBLIC_THEME as "dark" | "light" | undefined) || "light";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  // "block" so display type never paints with fallback metrics — the real
  // face is always what you see, even on the first paint.
  display: "block"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

/* Brand accent face — navbar logo + footer watermark only (variable font,
   so 500/700 render from the same file). */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arpit Kanani — Full Stack & AI/ML Engineer",
    template: "%s — Arpit Kanani"
  },
  description:
    "Arpit Kanani is a Full Stack & AI/ML Engineer crafting resilient distributed systems, high-throughput APIs, and refined production-grade web applications.",
  keywords: [
    "Arpit Kanani",
    "Full Stack Engineer",
    "AI/ML Engineer",
    "Distributed Systems",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "PyTorch",
    "Morbi Developer",
    "Gujarat Software Engineer"
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.githubUrl }],
  creator: personalInfo.name,
  openGraph: {
    title: "Arpit Kanani — Full Stack & AI/ML Engineer",
    description: personalInfo.tagline,
    type: "website",
    locale: "en_US",
    siteName: "Arpit Kanani"
  },
  twitter: {
    card: "summary_large_image",
    title: "Arpit Kanani — Full Stack & AI/ML Engineer",
    description: personalInfo.tagline
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: THEME === "light" ? "#f6f4ef" : "#0b0a09",
  colorScheme: THEME === "light" ? "light" : "dark"
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  email: personalInfo.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Morbi",
    addressRegion: "Gujarat",
    addressCountry: "IN"
  },
  sameAs: [personalInfo.githubUrl, personalInfo.linkedinUrl]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable} ${jetbrains.variable} ${spaceGrotesk.variable}${THEME === "light" ? " theme-light" : ""}`}
    >
      <body className="min-h-svh bg-void font-sans text-paper antialiased">
        <a
          href="#main-content"
          className="skip-link rounded-full bg-paper px-4 py-2 text-sm font-semibold text-void"
        >
          Skip to content
        </a>

        <SmoothScroll />
        <PageField />

        {/* Film grain — one static tile, barely visible, over everything */}
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none fixed inset-0 z-[92] opacity-[0.05]"
        />

        <ScrollProgress />
        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
        <BackToTop />
        <CustomCursor />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
