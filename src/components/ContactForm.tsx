"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Web Development",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      const subject = encodeURIComponent(`[Inquiry: ${formData.subject}] from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.subject}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    }, 400);
  };

  if (submitted) {
    return (
      <div className="border border-black bg-white p-8 text-center space-y-3">
        <CheckCircle2 className="w-8 h-8 text-black mx-auto" />
        <h3 className="text-lg font-bold text-black">Message Prepared</h3>
        <p className="text-xs text-[#52525b]">
          A direct email draft has been generated for {personalInfo.email}. I will reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-4 py-2 bg-black text-white text-xs font-mono font-semibold"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#e4e4e7] p-6 space-y-4 bg-white">
      <div>
        <label htmlFor="contact-name" className="block text-xs font-mono text-black font-semibold mb-1">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Name"
          className="w-full bg-[#fafafa] border border-[#d4d4d8] focus:border-black text-black text-xs font-mono px-3 py-2 outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-xs font-mono text-black font-semibold mb-1">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@example.com"
          className="w-full bg-[#fafafa] border border-[#d4d4d8] focus:border-black text-black text-xs font-mono px-3 py-2 outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-mono text-black font-semibold mb-1">
          Subject / Service
        </label>
        <select
          id="contact-subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full bg-[#fafafa] border border-[#d4d4d8] focus:border-black text-black text-xs font-mono px-3 py-2 outline-none cursor-pointer"
        >
          <option value="Full Stack Web App">Full Stack Web Development</option>
          <option value="AI / ML Integration">AI / ML & Agent Integration</option>
          <option value="Backend / API">Backend & API Architecture</option>
          <option value="General Inquiry">Freelance / General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono text-black font-semibold mb-1">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project or inquiry..."
          className="w-full bg-[#fafafa] border border-[#d4d4d8] focus:border-black text-black text-xs font-mono px-3 py-2 outline-none resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-black text-white font-mono text-xs font-bold hover:bg-[#27272a] transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
      >
        <Send className="w-3.5 h-3.5" />
        <span>{loading ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
