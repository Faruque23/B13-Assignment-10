"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // Keeps runtime error trace visible during development.
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rose-600">Unexpected Error</p>
      <h1 className="mt-3 text-3xl font-black text-foreground sm:text-5xl">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
        We could not load this page properly. Try again or return to home.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-strong"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
