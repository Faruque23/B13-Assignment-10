"use client";

import { useMemo, useState } from "react";
import { advertiseCandidates } from "../../../data/dashboardAdminData";

export default function AdvertiseTicketsPage() {
  const [activeIds, setActiveIds] = useState(() => new Set(["ad-1", "ad-2", "ad-3"]));

  const activeCount = useMemo(() => activeIds.size, [activeIds]);

  const toggleAdvertise = (id) => {
    setActiveIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 6) {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Advertise Tickets</h1>
      <p className="mt-2 text-sm text-slate-600">
        Approved tickets can be advertised. Maximum 6 active advertisements.
      </p>

      <p className="mt-3 rounded-md bg-surface-soft px-3 py-2 text-sm font-medium text-slate-700">
        Active advertised tickets: {activeCount}/6
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-soft text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Ticket</th>
              <th className="px-4 py-3 font-semibold">Approved</th>
              <th className="px-4 py-3 font-semibold">Advertised</th>
              <th className="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {advertiseCandidates.map((ticket) => {
              const isActive = activeIds.has(ticket.id);
              const canActivate = isActive || activeCount < 6;

              return (
                <tr key={ticket.id} className="border-t border-slate-200">
                  <td className="px-4 py-3 text-slate-700">{ticket.title}</td>
                  <td className="px-4 py-3 text-slate-700">{ticket.approved ? "Yes" : "No"}</td>
                  <td className="px-4 py-3 text-brand-strong">{isActive ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      disabled={!canActivate}
                      onClick={() => toggleAdvertise(ticket.id)}
                      className="rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      {isActive ? "Unadvertise" : "Advertise"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
