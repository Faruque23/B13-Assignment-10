import Link from "next/link";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function TicketCard({ ticket }) {
  return (
    <article className="rounded-2xl border border-teal-100 bg-surface p-4 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-bold text-foreground sm:text-lg">{ticket.title}</h3>
        <span className="rounded-md bg-surface-soft px-2 py-1 text-xs font-semibold text-brand-strong">
          {ticket.type}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600">
        <span>From</span>
        <span className="font-medium text-slate-800">{ticket.from}</span>
        <span>To</span>
        <span className="font-medium text-slate-800">{ticket.to}</span>
        <span>Departure</span>
        <span className="font-medium text-slate-800">{formatDate(ticket.departure)}</span>
        <span>Seat Left</span>
        <span className="font-medium text-slate-800">{ticket.quantity}</span>
      </div>

      <p className="mt-4 text-sm text-slate-600">Perks: {ticket.perks.join(", ")}</p>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-lg font-black text-brand-strong">৳{ticket.price}</p>
        <Link
          href={`/tickets/${ticket.id}`}
          className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-strong"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
