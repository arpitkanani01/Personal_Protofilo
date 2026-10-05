"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

/**
 * Route-level error boundary. If a client component throws at runtime,
 * this keeps the visitor on-brand instead of dropping them onto the
 * framework's default error screen.
 */
export default function Error({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[75svh] w-full max-w-[1200px] flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
        Error / Off the rails
      </p>
      <h1 className="mt-6 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[1] text-paper">
        Something <em className="italic text-ember">snapped.</em>
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-mist">
        A momentary glitch, not a dead end. Try again — and if it keeps
        happening, email{" "}
        <a
          href={`mailto:${personalInfo.email}`}
          className="text-paper underline-offset-4 hover:underline"
        >
          {personalInfo.email}
        </a>
        .
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={reset}
          data-cursor="invert"
          className="inline-flex items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
        >
          Try again
        </button>
        <Link
          href="/"
          data-cursor="link"
          className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper hover:bg-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </div>
  );
}
