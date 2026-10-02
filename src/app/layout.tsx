import type { Metadata } from "next";
import "./globals.css";
import { TelemetryBar } from "@/components/TelemetryBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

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
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-black font-sans antialiased selection:bg-black selection:text-white">
        {/* Top Operational Telemetry */}
        <TelemetryBar />

        {/* Global Primary Navigation */}
        <Navbar />

        {/* Dynamic Viewport Surface */}
        <main id="main-content" className="min-h-[calc(100vh-14rem)] bg-white text-black">
          {children}
        </main>

        {/* Global Monolithic Footer */}
        <Footer />

        {/* Difference Spring Cursor Follower (Desktop only) */}
        <CustomCursor />
      </body>
    </html>
  );
}
