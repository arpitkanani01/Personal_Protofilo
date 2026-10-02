"use client";

import { useEffect, useRef, useState } from "react";
import { Send, CheckCircle2, ChevronDown, Check } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-accent focus:bg-white";

const SUBJECTS = [
  { value: "Full Stack Web App", label: "Full Stack Web Development" },
  { value: "AI / ML Integration", label: "AI / ML & Agent Integration" },
  { value: "Backend / API", label: "Backend & API Architecture" },
  { value: "General Inquiry", label: "Freelance / General Inquiry" }
];

/* ------------------------------------------------------------------ */
/* Custom dropdown — fully clickable and keyboard accessible           */
/* ------------------------------------------------------------------ */
function SubjectSelect({
  value,
  onChange
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(() =>
    Math.max(0, SUBJECTS.findIndex((s) => s.value === value))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = SUBJECTS.find((s) => s.value === value) ?? SUBJECTS[0];

  // Close when clicking anywhere outside the dropdown.
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const commit = (index: number) => {
    onChange(SUBJECTS[index].value);
    setHighlighted(index);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        if (!open) {
          setOpen(true);
          return;
        }
        const delta = event.key === "ArrowDown" ? 1 : -1;
        setHighlighted(
          (prev) => (prev + delta + SUBJECTS.length) % SUBJECTS.length
        );
        break;
      }
      case "Enter":
      case " ": {
        event.preventDefault();
        if (open) {
          commit(highlighted);
        } else {
          setHighlighted(
            Math.max(
              0,
              SUBJECTS.findIndex((s) => s.value === value)
            )
          );
          setOpen(true);
        }
        break;
      }
      case "Escape": {
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      }
      case "Tab": {
        setOpen(false);
        break;
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        id="contact-subject"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="contact-subject-options"
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-surface-2 px-4 py-3 text-left text-sm text-ink outline-none transition-colors",
          open
            ? "border-accent bg-white"
            : "border-line hover:border-line-strong focus:border-accent"
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul
          id="contact-subject-options"
          role="listbox"
          aria-labelledby="contact-subject"
          className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-line bg-white p-1 shadow-lift"
        >
          {SUBJECTS.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlighted;

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => commit(index)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-colors",
                  isSelected ? "font-semibold text-ink" : "text-muted",
                  isHighlighted && "bg-accent-soft text-accent-ink"
                )}
              >
                <span>{option.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0 text-accent" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */
export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: SUBJECTS[0].value,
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

      const subject = encodeURIComponent(
        `[Inquiry: ${formData.subject}] from ${formData.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.subject}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    }, 400);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-10 text-center shadow-soft">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-ink">
          Your message is ready
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
          An email draft to {personalInfo.email} has been opened. I usually
          reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-accent-ink"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium text-ink"
          >
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Jane Doe"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium text-ink"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-ink">
          What do you need?
        </span>
        <SubjectSelect
          value={formData.subject}
          onChange={(subject) => setFormData({ ...formData, subject })}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium text-ink"
        >
          Project details
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Tell me about your project, goals, and timeline…"
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        <span>{loading ? "Preparing…" : "Send message"}</span>
      </button>
    </form>
  );
}
