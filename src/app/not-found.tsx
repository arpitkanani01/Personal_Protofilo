import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-32 text-center space-y-6 bg-white text-black">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f4f4f5] border border-[#e4e4e7] text-xs font-mono text-[#52525b] uppercase">
        <Terminal className="w-3.5 h-3.5 text-black" />
        <span className="font-semibold text-black">404 // NULL_POINTER_EXCEPTION</span>
      </div>

      <h1 className="text-4xl sm:text-6xl font-bold font-sans tracking-tight text-black">
        Coordinate Not Found
      </h1>

      <p className="text-sm sm:text-base font-mono text-[#52525b] max-w-md mx-auto leading-relaxed">
        The requested system route does not exist in the navigation registry or has been re-indexed.
      </p>

      <div className="pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#27272a] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Root Node</span>
        </Link>
      </div>
    </div>
  );
}
