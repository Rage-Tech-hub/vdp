"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col justify-center bg-ink px-6 py-24 text-bone">
      <div className="mx-auto max-w-xl">
        <div className="font-display text-7xl text-brass">Oops.</div>
        <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
          Something didn&apos;t load.
        </h1>
        <p className="mt-4 text-bone/70">
          That&apos;s on us, not you. Try again — or reach us directly and we&apos;ll
          pick it up from there.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={reset}
            className="rounded-full bg-brass px-6 py-3 text-sm font-semibold text-ink transition hover:bg-brass-soft"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/20 px-6 py-3 text-sm transition hover:border-brass hover:text-brass"
          >
            Back to home
          </Link>
          <a
            href="tel:+2347001239004"
            className="rounded-full border border-white/20 px-6 py-3 text-sm transition hover:border-brass hover:text-brass"
          >
            +234 700 123 9004
          </a>
        </div>
        {error.digest && (
          <p className="mt-8 font-mono text-xs text-bone/50">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
}
