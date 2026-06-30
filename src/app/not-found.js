import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-strong">
        404 Error
      </p>
      <h1 className="mt-3 text-3xl font-black text-foreground sm:text-5xl">
        This route does not exist
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
        The page you requested may have been moved or removed. Use the button
        below to continue booking from the home page.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-strong"
      >
        Go to Home
      </Link>
    </section>
  );
}
