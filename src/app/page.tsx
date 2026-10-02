import Link from "next/link";
import { personalInfo, statistics, projects, services } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-20 bg-white text-black">
      {/* Clean, Spacious Hero */}
      <section aria-labelledby="hero-title" className="space-y-6 pt-4 sm:pt-8">
        <div className="inline-block px-3 py-1 bg-[#f4f4f5] text-xs font-mono text-[#52525b]">
          {personalInfo.title} • {personalInfo.location}
        </div>

        <h1
          id="hero-title"
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-black max-w-4xl leading-[1.08]"
        >
          {personalInfo.tagline}
        </h1>

        <p className="text-base sm:text-lg text-[#52525b] max-w-2xl font-mono leading-relaxed">
          {personalInfo.bio}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/projects"
            className="px-5 py-2.5 bg-black text-white text-xs font-mono font-semibold hover:bg-[#27272a] transition-colors inline-flex items-center gap-1.5"
          >
            <span>View Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 border border-black text-black text-xs font-mono hover:bg-black hover:text-white transition-colors"
          >
            Contact Me
          </Link>
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 text-xs font-mono text-[#71717a] hover:text-black transition-colors"
          >
            WhatsApp →
          </a>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section aria-label="Statistics" className="border-y border-[#e4e4e7] py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statistics.map((stat, idx) => (
            <div key={idx}>
              <div className="text-3xl font-bold font-mono text-black tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-mono text-[#71717a] mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section aria-labelledby="featured-projects">
        <div className="flex items-center justify-between mb-8 border-b border-[#e4e4e7] pb-4">
          <h2 id="featured-projects" className="text-2xl font-bold text-black tracking-tight">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-xs font-mono text-[#71717a] hover:text-black flex items-center gap-1"
          >
            <span>All Projects</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Services Snapshot */}
      <section aria-labelledby="services-title">
        <SectionHeader
          title="What I Do"
          description="Services and capabilities I provide for clients and startups."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="border border-[#e4e4e7] p-5 flex flex-col justify-between hover:border-black transition-colors"
            >
              <div>
                <span className="text-xs font-mono text-[#71717a] block mb-2">
                  {service.number}
                </span>
                <h3 className="text-base font-bold text-black mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-[#52525b] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Call to Action */}
      <section className="bg-black text-white p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Have a project in mind?
          </h2>
          <p className="text-xs sm:text-sm font-mono text-[#a1a1aa] mt-1">
            Let&apos;s build something fast, reliable, and clean.
          </p>
        </div>

        <Link
          href="/contact"
          className="px-6 py-3 bg-white text-black font-mono text-xs font-bold hover:bg-[#e4e4e7] transition-colors inline-flex items-center gap-2 shrink-0"
        >
          <span>Get in Touch</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
