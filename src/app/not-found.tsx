import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0b121b] text-white flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/15 ring-1 ring-gold-400/40 text-gold-400">
          <Shield className="h-8 w-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold uppercase text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-white/70">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-bold text-[#070b10] hover:bg-gold-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Dependent Force</span>
        </Link>
      </div>
    </main>
  );
}
