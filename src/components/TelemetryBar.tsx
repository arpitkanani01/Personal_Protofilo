"use client";

import { personalInfo } from "@/data/portfolio";

export function TelemetryBar() {
  return (
    <div className="w-full bg-[#fafafa] border-b border-[#e4e4e7] text-xs font-mono py-1.5 px-4 sm:px-8 text-[#71717a]">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
          <span className="text-black font-medium">{personalInfo.availability}</span>
          <span className="text-[#d4d4d8] hidden sm:inline">•</span>
          <span className="hidden sm:inline">{personalInfo.location}</span>
        </div>

        <a
          href={`mailto:${personalInfo.email}`}
          className="text-[#52525b] hover:text-black transition-colors"
        >
          {personalInfo.email}
        </a>
      </div>
    </div>
  );
}
