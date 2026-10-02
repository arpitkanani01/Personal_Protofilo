import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Arpit Kanani | Full Stack & AI/ML Engineer",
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
    "DairyFlow",
    "Morbi Developer",
    "Gujarat Software Engineer"
  ],
  authors: [{ name: "Arpit Kanani", url: "https://github.com/SavageStorm1" }],
  openGraph: {
    title: "Arpit Kanani | Full Stack & AI/ML Engineer",
    description:
      "Crafting resilient distributed systems and refined web applications.",
    type: "website",
    locale: "en_US",
    siteName: "Arpit Kanani"
  },
  twitter: {
    card: "summary_large_image",
    title: "Arpit Kanani | Full Stack & AI/ML Engineer",
    description:
      "Crafting resilient distributed systems and refined web applications."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <Navbar />

        <main id="main-content" className="min-h-screen">
          {children}
        </main>

        <Footer />

        {/* Appears once the reader is past the first screen. */}
        <BackToTop />

        {/* Stands in for the system pointer on desktop. */}
        <CustomCursor />
      </body>
    </html>
  );
}
