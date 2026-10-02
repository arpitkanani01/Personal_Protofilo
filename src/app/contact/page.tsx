import { personalInfo } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Contact | Arpit Kanani — Full Stack & AI/ML Engineer",
  description: "Get in touch with Arpit Kanani for projects, contracts, or engineering inquiries."
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-12 bg-white text-black">
      <PageHeader
        title="Contact"
        description="Let's connect. I am available for freelance projects and engineering roles."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Information */}
        <div className="md:col-span-5 space-y-6">
          <div className="border border-[#e4e4e7] p-6 space-y-4 bg-[#fafafa]">
            <h2 className="text-sm font-bold font-mono text-black uppercase tracking-wider border-b border-[#e4e4e7] pb-2">
              Direct Contact
            </h2>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-black shrink-0" />
                <a href={`mailto:${personalInfo.email}`} className="text-black hover:underline font-semibold">
                  {personalInfo.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-black shrink-0" />
                <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-black hover:underline">
                  {personalInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-black shrink-0" />
                <span className="text-[#52525b]">{personalInfo.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-black text-white text-xs font-mono text-center block font-semibold hover:bg-[#27272a] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="border border-[#e4e4e7] p-6 space-y-3 bg-[#fafafa]">
            <h3 className="text-xs font-bold font-mono text-black uppercase tracking-wider">
              Profiles
            </h3>
            <div className="flex gap-4 text-xs font-mono">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:underline inline-flex items-center gap-1 font-semibold"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Simple Form */}
        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
