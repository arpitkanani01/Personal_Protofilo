"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const FIELD_CLASSES =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3.5 text-sm text-paper placeholder:text-faint transition-colors duration-300 focus:border-ember focus:outline-none";

/**
 * Front-end-only contact form. With no backend, submitting composes a
 * prefilled email in the visitor's own mail client — nothing is stored,
 * posted or tracked anywhere. WhatsApp covers people who prefer chat.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Project enquiry — ${name}`);
    const body = encodeURIComponent(
      `Hi Arpit,\n\n${message}\n\n— ${name}\n${email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-ink/40 p-7 sm:p-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">
        Write directly
      </p>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-mist"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className={FIELD_CLASSES}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-mist"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            className={FIELD_CLASSES}
          />
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="contact-message"
          className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-mist"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What are you building, and when does it need to ship?"
          className={`${FIELD_CLASSES} resize-y`}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          data-cursor="invert"
          className="inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
        >
          Send message
          <ArrowRight className="h-4 w-4" />
        </button>

        {sent && (
          <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-mist" role="status">
            <Check className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
            Opening your mail app — nothing is stored on this site.
          </p>
        )}
      </div>

      <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-faint">
        This form has no backend by design: it composes an email in your own
        mail client with everything prefilled. Prefer chat?{" "}
        <a
          href={personalInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="brand"
          data-cursor-brand="whatsapp"
          className="text-paper underline-offset-4 hover:underline"
        >
          Message on WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
