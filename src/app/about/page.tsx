import Link from "next/link";
import { personalInfo, skills, experience } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "About Arpit Kanani: background, technical stack, and experience."
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-16 bg-white text-black">
      <PageHeader
        title="About Me"
        description="Background, technical skills, and software development experience."
      />

      {/* Bio Section */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-black tracking-tight">
          Engineering reliable web applications and AI systems.
        </h2>
        <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
          {personalInfo.bio}
        </p>
        <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
          {personalInfo.aboutShort}
        </p>
      </section>

      {/* Tech Stack */}
      <section>
        <SectionHeader title="Technical Stack" />

        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-mono text-[#71717a] uppercase mb-2">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((s) => (
                <span key={s} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#71717a] uppercase mb-2">Backend & APIs</h3>
            <div className="flex flex-wrap gap-2">
              {skills.backend.map((s) => (
                <span key={s} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#71717a] uppercase mb-2">Databases</h3>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((s) => (
                <span key={s} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#71717a] uppercase mb-2">AI / ML & Agents</h3>
            <div className="flex flex-wrap gap-2">
              {skills.aiml.map((s) => (
                <span key={s} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono text-[#71717a] uppercase mb-2">Tools & DevOps</h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((s) => (
                <span key={s} className="px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-black">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section>
        <SectionHeader title="Experience" />

        <div className="space-y-6 border-l border-[#e4e4e7] pl-4 sm:pl-6 ml-2">
          {experience.map((exp, idx) => (
            <div key={idx} className="space-y-1 relative">
              <div className="absolute -left-[21px] sm:-left-[29px] top-1.5 w-2 h-2 bg-black rounded-full" />
              <div className="text-xs font-mono text-[#71717a]">{exp.period}</div>
              <h3 className="text-base font-bold text-black">{exp.role}</h3>
              <div className="text-xs font-mono text-[#52525b]">{exp.company} • {exp.location}</div>
              <p className="text-xs sm:text-sm text-[#52525b] pt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Link */}
      <section className="pt-6 border-t border-[#e4e4e7] flex items-center justify-between">
        <span className="text-xs font-mono text-[#71717a]">Interested in collaborating?</span>
        <Link
          href="/contact"
          className="text-xs font-mono font-semibold text-black hover:underline flex items-center gap-1"
        >
          <span>Get in Touch</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </div>
  );
}
