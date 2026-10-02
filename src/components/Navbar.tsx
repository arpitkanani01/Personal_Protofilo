"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo, navigationLinks } from "@/data/portfolio";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#e4e4e7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Monogram Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label="Arpit Kanani Home"
        >
          <div className="w-8 h-8 bg-black text-white font-mono font-bold text-xs flex items-center justify-center">
            {personalInfo.monogram}
          </div>
          <span className="text-sm font-semibold text-black tracking-tight">
            {personalInfo.name}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1">
          {navigationLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-1.5 text-xs font-mono tracking-wide transition-colors",
                  isActive
                    ? "text-black font-semibold border-b-2 border-black"
                    : "text-[#71717a] hover:text-black"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="px-4 py-2 text-xs font-mono text-white bg-black hover:bg-[#27272a] transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-black border border-[#e4e4e7]"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#e4e4e7] bg-white px-4 py-4 space-y-2">
          {navigationLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-2 text-sm font-mono",
                  isActive ? "bg-black text-white font-semibold" : "text-[#52525b]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-2 text-center text-xs font-mono bg-black text-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
