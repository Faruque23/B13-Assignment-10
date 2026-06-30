"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { allTickets } from "../../../data/tickets";

function getTimeLeft(targetDate) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return "Departure time passed";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return `${days}d ${hours}h ${minutes}m remaining`;
}

export default function TicketDetailsPage({ params }) {
  const ticketId = params?.id;
  const ticket = useMemo(
    () => allTickets.find((item) => item.id === ticketId),
    [ticketId],
  );

  const [timeLeft, setTimeLeft] = useState("");
  const [hasDeparted, setHasDeparted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [bookingStatus, setBookingStatus] = useState("");

  useEffect(() => {
    if (!ticket) return;

    const updateCountdown = () => {
      const departed = new Date(ticket.departure).getTime() <= Date.now();
      setHasDeparted(departed);
      setTimeLeft(getTimeLeft(ticket.departure));
    };

    updateCountdown();

    const timer = window.setInterval(() => {
      updateCountdown();
    }, 60000);

    return () => window.clearInterval(timer);
  }, [ticket]);

  if (!ticket) {
    return (
      <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Ticket not found</h1>
        <p className="mt-2 text-slate-600">
          The ticket you requested does not exist in current listings.
        </p>
      </section>
    );
  }

  const soldOut = ticket.quantity <= 0;
  const canBook = !hasDeparted && !soldOut;

  const submitBooking = (event) => {
    event.preventDefault();

    if (quantity < 1 || quantity > ticket.quantity) {
      setBookingStatus("Booking quantity exceeds available ticket quantity.");
      return;
    }

    setBookingStatus(
      `Booking request submitted for ${quantity} seat(s). Initial status: pending.`,
    );
    setIsModalOpen(false);
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-teal-100 bg-surface p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-strong">
          Protected Ticket Details
        </p>
        <h1 className="mt-2 text-2xl font-black text-foreground sm:text-3xl">
          {ticket.title}
        </h1>

        <div className="mt-5 grid gap-3 rounded-xl bg-surface-soft p-4 text-sm text-slate-700 sm:grid-cols-2">
          <p>
            <span className="font-semibold">From:</span> {ticket.from}
          </p>
          <p>
            <span className="font-semibold">To:</span> {ticket.to}
          </p>
          <p>
            <span className="font-semibold">Transport:</span> {ticket.type}
          </p>
          <p>
            <span className="font-semibold">Available Quantity:</span> {ticket.quantity}
          </p>
          <p>
            <span className="font-semibold">Price:</span> BDT {ticket.price}
          </p>
          <p>
            <span className="font-semibold">Departure:</span>{" "}
            {new Date(ticket.departure).toLocaleString("en-BD")}
          </p>
        </div>

        <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700">
          Countdown: {timeLeft}
        </p>

        <p className="mt-4 text-sm text-slate-700">
          Perks: {ticket.perks.join(", ")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!canBook}
            onClick={() => setIsModalOpen(true)}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Book Now
          </button>
          {!canBook && (
            <p className="text-sm font-medium text-rose-600">
              Booking unavailable because departure passed or no seats remain.
            </p>
          )}
          <Link
            href="/tickets"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            Back to All Tickets
          </Link>
        </div>

        {bookingStatus && (
          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
            {bookingStatus}
          </p>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">Select Quantity</h2>
            <p className="mt-1 text-sm text-slate-600">
              Max available: {ticket.quantity}
            </p>

            <form className="mt-4 space-y-4" onSubmit={submitBooking}>
              <label className="block text-sm font-medium text-slate-700">
                Booking Quantity
                <input
                  type="number"
                  min={1}
                  max={ticket.quantity}
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
                />
              </label>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
