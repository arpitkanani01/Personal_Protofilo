import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found"
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75svh] w-full max-w-[1200px] flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">
        404 / Off the grid
      </p>
      <h1 className="mt-6 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[1] text-paper">
        This page <em className="italic text-ember">doesn&apos;t</em> exist.
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-mist">
        The link is broken or the page has moved. Everything worth finding
        lives one click away.
      </p>
      <Link
        href="/"
        data-cursor="invert"
        className="mt-10 inline-flex w-fit items-center gap-2.5 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-ember"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </div>
  );
}
