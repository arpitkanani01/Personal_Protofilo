"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import {
  EMAIL_MAX,
  MESSAGE_MAX,
  NAME_MAX,
  SUBJECT_MAX,
  oneLine,
  sanitizeBody
} from "@/lib/sanitize";

/**
 * Front-end-only contact form. With no backend, submitting composes a
 * prefilled email in the visitor's own mail client — nothing is stored,
 * posted or tracked anywhere. WhatsApp covers people who prefer chat.
 *
 * The mailto hand-off is hardened in @/lib/sanitize — control-character
 * stripping and length caps, because encodeURIComponent alone still lets a
 * multi-line "name" become a second mail header — and the behaviour is
 * pinned by tests/sanitize.test.ts.
 */

/* No `outline-none` here on purpose: the global :focus-visible rule in
   globals.css draws a 2px ember outline with 3px offset, and killing it
   on inputs was leaving keyboard users with nothing but a border tint
   (WCAG 2.4.7 Focus Visible). */
const FIELD_CLASSES =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3.5 text-sm text-paper placeholder:text-faint transition-colors duration-300 focus:border-ember";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // A trimmed, control-character-free, length-capped copy of each field.
    // What the visitor typed is never passed straight into the URI.
    const safeName = oneLine(name, NAME_MAX);
    const safeMessage = sanitizeBody(message, MESSAGE_MAX);
    const safeEmail = oneLine(email, EMAIL_MAX);

    if (!safeName || !safeMessage || !safeEmail) return;

    const subject = encodeURIComponent(
      oneLine(`Project enquiry — ${safeName}`, SUBJECT_MAX)
    );
    const encodedBody = encodeURIComponent(
      `Hi Arpit,\n\n${safeMessage}\n\n— ${safeName}\n${safeEmail}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${encodedBody}`;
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
            maxLength={NAME_MAX}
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
            maxLength={EMAIL_MAX}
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
          maxLength={MESSAGE_MAX}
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
          <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-mist" role="status">
            <Check className="h-3.5 w-3.5 shrink-0 text-ember" aria-hidden="true" />
            <span>
              Your mail app should open with everything prefilled. Nothing
              opens?{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-paper underline-offset-4 hover:underline"
              >
                Email me directly
              </a>
              .
            </span>
          </p>
        )}
      </div>

      <p className="mt-6 border-t border-line pt-5 text-xs leading-relaxed text-faint">
        This form has no backend by design: it composes an email in your own
        mail client with everything prefilled. Nothing is sent to a server,
        stored or seen by me until you press send in your own mail app — see{" "}
        <Link href="/privacy" className="text-paper underline-offset-4 hover:underline">
          the privacy notice
        </Link>
        . Prefer chat?{" "}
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
