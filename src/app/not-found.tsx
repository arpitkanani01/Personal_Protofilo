import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20">
      <div
        className="bg-grid-fine pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float"
        aria-hidden="true"
      />

      <div className="relative max-w-lg text-center">
        <span className="text-gradient font-display text-6xl font-bold tracking-tight sm:text-7xl">
          404
        </span>

        <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          This page took a wrong turn
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-muted">
          The link you followed doesn&apos;t exist here. Let&apos;s get you back
          to something real.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-accent transition-colors duration-200 hover:bg-accent-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent-ink"
          >
            <span>See the work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
