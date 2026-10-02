"use client";

import { useEffect, useRef, useState } from "react";
import { Send, CheckCircle2, ChevronDown, Check } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full bg-[#fafafa] border border-[#d4d4d8] focus:border-black text-black text-xs font-mono px-3 py-2 outline-none transition-colors";

const labelClass =
  "block text-xs font-mono text-black font-semibold mb-1";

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
          inputClass,
          "flex cursor-pointer items-center justify-between gap-3 text-left",
          open ? "border-black bg-white" : "hover:border-black"
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 shrink-0 text-[#71717a] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul
          id="contact-subject-options"
          role="listbox"
          aria-labelledby="contact-subject"
          className="absolute z-30 mt-1 w-full border border-[#e4e4e7] bg-white py-1"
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
                  "flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-xs font-mono transition-colors",
                  isSelected ? "font-semibold text-black" : "text-[#52525b]",
                  isHighlighted && "bg-[#f4f4f5] text-black"
                )}
              >
                <span>{option.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-black" />}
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
      <div className="border border-black bg-white p-8 text-center space-y-3">
        <CheckCircle2 className="w-8 h-8 text-black mx-auto" />
        <h3 className="text-lg font-bold text-black">Message Prepared</h3>
        <p className="text-xs text-[#52525b]">
          A direct email draft has been generated for {personalInfo.email}. I
          will reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-4 py-2 bg-black text-white text-xs font-mono font-semibold cursor-pointer hover:bg-[#27272a] transition-colors"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#e4e4e7] p-6 space-y-4 bg-white">
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject / Service
        </label>
        <SubjectSelect
          value={formData.subject}
          onChange={(subject) => setFormData({ ...formData, subject })}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Tell me about your project or inquiry..."
          className={`${inputClass} resize-y`}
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
