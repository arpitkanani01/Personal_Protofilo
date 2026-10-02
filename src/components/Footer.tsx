import Link from "next/link";
import { personalInfo, navigationLinks } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#fafafa] border-t border-[#e4e4e7] py-12 mt-20 text-xs font-mono">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-black text-white font-mono font-bold text-[10px] flex items-center justify-center">
            {personalInfo.monogram}
          </div>
          <span className="text-black font-semibold">
            {personalInfo.name}
          </span>
          <span className="text-[#a1a1aa]">•</span>
          <span className="text-[#71717a]">
            {personalInfo.location}
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 text-[#71717a]">
          {navigationLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-black transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        {/* External */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#71717a] hover:text-black inline-flex items-center gap-0.5"
          >
            GitHub <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#71717a] hover:text-black inline-flex items-center gap-0.5"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
