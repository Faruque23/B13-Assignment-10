"use client";

import { useAuth } from "../../../context/AuthContext";

export default function AddTicketPage() {
  const { user } = useAuth();

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Add Ticket</h1>
      <p className="mt-2 text-sm text-slate-600">
        New tickets start with pending verification status after submission.
      </p>

      <form className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Title
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Transport Type
          <select className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2">
            <option>Bus</option>
            <option>Train</option>
            <option>Launch</option>
            <option>Flight</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          From
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          To
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Price
          <input type="number" className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Quantity
          <input type="number" className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Departure
          <input type="datetime-local" className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Perks
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Comma separated perks" />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Image URL (imgbb in production)
          <input className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Vendor Name (Readonly)
          <input value={user?.name || ""} readOnly className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2" />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Vendor Email (Readonly)
          <input value={user?.email || ""} readOnly className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2" />
        </label>

        <button type="button" className="sm:col-span-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white">
          Submit Ticket
        </button>
      </form>
    </section>
  );
}
