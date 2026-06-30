import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-teal-200 bg-linear-to-r from-teal-700 via-cyan-600 to-orange-500 p-8 text-white sm:p-12">
      <div className="absolute -right-20 -top-16 h-56 w-56 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-amber-300/25 blur-3xl" />

      <div className="relative max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-sm">
          Online Ticket Booking Platform
        </p>
        <h1 className="text-3xl font-black leading-tight sm:text-5xl">
          Compare routes and lock your seat before the city wakes up.
        </h1>
        <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">
          One account for bus, train, launch, and flight tickets with live
          booking status and secure payment tracking.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tickets"
            className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-teal-700 hover:bg-teal-50"
          >
            Explore Tickets
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-white/70 px-4 py-2 text-sm font-bold text-white hover:bg-white/15"
          >
            Open Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}
