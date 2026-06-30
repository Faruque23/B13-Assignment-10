import { vendorTickets } from "../../../data/dashboardVendorData";

export default function MyAddedTicketsPage() {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">My Added Tickets</h1>
      <p className="mt-2 text-sm text-slate-600">
        Rejected tickets have update and delete actions disabled.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vendorTickets.map((ticket) => {
          const rejected = ticket.status === "rejected";

          return (
            <article key={ticket.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-base font-bold text-foreground">{ticket.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{ticket.from} to {ticket.to} - {ticket.type}</p>
              <p className="mt-1 text-sm text-slate-600">Price: BDT {ticket.price}</p>
              <p className="mt-1 text-sm text-slate-600">Quantity: {ticket.quantity}</p>
              <p className="mt-2 text-sm">
                Status: <span className="capitalize font-semibold text-brand-strong">{ticket.status}</span>
              </p>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  disabled={rejected}
                  className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Update
                </button>
                <button
                  type="button"
                  disabled={rejected}
                  className="rounded-md border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
