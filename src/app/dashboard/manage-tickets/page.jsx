"use client";

import { useState } from "react";
import { moderationTickets } from "../../../data/dashboardAdminData";

export default function ManageTicketsPage() {
  const [tickets, setTickets] = useState(moderationTickets);

  const updateStatus = (id, status) => {
    setTickets((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Manage Tickets</h1>
      <p className="mt-2 text-sm text-slate-600">Approve or reject tickets submitted by vendors.</p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-soft text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Ticket</th>
              <th className="px-4 py-3 font-semibold">Vendor</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="border-t border-slate-200">
                <td className="px-4 py-3 text-slate-700">{ticket.title}</td>
                <td className="px-4 py-3 text-slate-700">{ticket.vendor}</td>
                <td className="px-4 py-3 capitalize text-brand-strong">{ticket.status}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateStatus(ticket.id, "approved")}
                      className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(ticket.id, "rejected")}
                      className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
