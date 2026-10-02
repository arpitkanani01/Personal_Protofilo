import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-muted">
        Error 404
      </span>

      <h1 className="mt-6 text-4xl font-semibold text-ink sm:text-6xl">
        Page not found
      </h1>

      <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>

      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-accent-ink"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
        <span>Back to home</span>
      </Link>
    </div>
  );
}
