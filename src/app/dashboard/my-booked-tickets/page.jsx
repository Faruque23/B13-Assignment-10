"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { bookedTickets } from "../../../data/dashboardUserData";

function countdown(departure, now) {
  const diff = new Date(departure).getTime() - now;
  if (diff <= 0) return "Departure passed";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return `${days}d ${hours}h ${minutes}m`;
}

export default function MyBookedTicketsPage() {
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">My Booked Tickets</h1>
      <p className="mt-2 text-sm text-slate-600">
        Live booking statuses with quantity, total price, and departure countdown.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {bookedTickets.map((item) => {
          const showCountdown = item.status !== "rejected";

          return (
            <article
              key={item.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={1200}
                height={480}
                className="h-36 w-full object-cover"
              />
              <div className="space-y-2 p-4 text-sm text-slate-700">
                <h2 className="text-base font-bold text-foreground">{item.title}</h2>
                <p>
                  <span className="font-semibold">Route:</span> {item.from} to {item.to}
                </p>
                <p>
                  <span className="font-semibold">Departure:</span>{" "}
                  {new Date(item.departure).toLocaleString("en-BD")}
                </p>
                <p>
                  <span className="font-semibold">Qty:</span> {item.quantity}
                </p>
                <p>
                  <span className="font-semibold">Total:</span> BDT {item.total}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  <span className="capitalize text-brand-strong">{item.status}</span>
                </p>
                {showCountdown && (
                  <p className="rounded-md bg-amber-50 px-2 py-1 font-medium text-amber-700">
                    Countdown: {countdown(item.departure, currentTime)}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
