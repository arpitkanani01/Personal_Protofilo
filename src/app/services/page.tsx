import Link from "next/link";
import { services, faqs } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Services | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "Web development, AI/ML integration, and backend engineering services."
};

const workProcess = [
  { step: "01", title: "Discovery", desc: "Understanding requirements, constraints, and project scope." },
  { step: "02", title: "Architecture", desc: "Designing schemas, API contracts, and technology stack." },
  { step: "03", title: "Development", desc: "Fast, clean implementation with regular progress updates." },
  { step: "04", title: "Deployment", desc: "Testing, performance optimization, and production launch." }
];

export default function ServicesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-20 bg-white text-black">
      <PageHeader
        title="Services"
        description="Engineering services for startups, agencies, and businesses."
      />

      {/* Services Grid */}
      <section className="space-y-8">
        <SectionHeader title="What I Offer" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="border border-[#e4e4e7] p-6 hover:border-black transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono text-[#71717a] block mb-2">
                  {service.number}
                </span>
                <h3 className="text-xl font-bold text-black mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2 text-xs font-mono text-[#52525b]">
                  {service.deliverables.map((d, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-black shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#e4e4e7]">
                <Link
                  href="/contact"
                  className="text-xs font-mono font-semibold text-black hover:underline inline-flex items-center gap-1"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Process */}
      <section>
        <SectionHeader title="Process" description="How I take a project from concept to production." />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {workProcess.map((p) => (
            <div key={p.step} className="border border-[#e4e4e7] p-5 bg-[#fafafa]">
              <div className="text-xl font-mono font-bold text-black mb-2">{p.step}</div>
              <h3 className="text-sm font-bold text-black mb-1">{p.title}</h3>
              <p className="text-xs text-[#52525b] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section>
        <SectionHeader title="FAQ" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-[#e4e4e7] p-5">
              <h3 className="text-sm font-bold text-black mb-2">{faq.question}</h3>
              <p className="text-xs text-[#52525b] leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-black text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Need something built?</h2>
          <p className="text-xs font-mono text-[#a1a1aa] mt-0.5">Let&apos;s talk about your requirements.</p>
        </div>
        <Link
          href="/contact"
          className="px-5 py-2.5 bg-white text-black font-mono text-xs font-bold hover:bg-[#e4e4e7] transition-colors shrink-0"
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
}
