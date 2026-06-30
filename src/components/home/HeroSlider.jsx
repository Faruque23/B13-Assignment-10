"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    id: "sl-1",
    eyebrow: "Weekend Escape",
    title: "Grab late-night seats before rush-hour prices spike.",
    description:
      "Track routes across bus, train, launch, and flight in one booking flow.",
    from: "from-teal-700",
    via: "via-cyan-600",
    to: "to-orange-500",
  },
  {
    id: "sl-2",
    eyebrow: "Vendor Verified",
    title: "Compare approved tickets only and book with confidence.",
    description:
      "Every listing is role-reviewed before it appears on the platform.",
    from: "from-sky-700",
    via: "via-blue-600",
    to: "to-emerald-500",
  },
  {
    id: "sl-3",
    eyebrow: "Fast Checkout",
    title: "Monitor booking status from request to payment confirmation.",
    description:
      "Countdown, booking quantity rules, and transaction history stay transparent.",
    from: "from-orange-700",
    via: "via-rose-600",
    to: "to-amber-500",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const current = slides[active];

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border border-teal-200 bg-linear-to-r ${current.from} ${current.via} ${current.to} p-8 text-white sm:p-12`}
    >
      <div className="absolute -right-20 -top-16 h-56 w-56 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-amber-300/25 blur-3xl" />

      <div className="relative max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-sm">
          {current.eyebrow}
        </p>
        <h1 className="text-3xl font-black leading-tight sm:text-5xl">{current.title}</h1>
        <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">{current.description}</p>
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
        <div className="mt-5 flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full ${index === active ? "w-8 bg-white" : "w-3 bg-white/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
