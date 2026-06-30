import HeroSection from "../components/home/HeroSection";
import SectionHeading from "../components/home/SectionHeading";
import TicketCard from "../components/home/TicketCard";
import { advertisedTickets, latestTickets } from "../data/tickets";

const trustHighlights = [
  { label: "Active Routes", value: "120+" },
  { label: "Monthly Bookings", value: "34K" },
  { label: "Vendor Partners", value: "85" },
  { label: "On-time Support", value: "24/7" },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 pb-14 pt-10 sm:px-6 lg:px-8">
      <HeroSection />

      <section>
        <SectionHeading
          eyebrow="Featured"
          title="Advertised Tickets"
          description="Six admin-highlighted routes for travelers who want quick booking decisions with confidence."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {advertisedTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Fresh"
          title="Latest Ticket Listings"
          description="Recently published routes from verified vendors so users can compare options before seats run out."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {latestTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-orange-100 bg-linear-to-r from-orange-50 to-amber-50 p-6 sm:p-8">
        <SectionHeading
          eyebrow="Proof"
          title="Why Travelers Stick With TicketBari"
          description="Operational metrics and transparent booking states help users trust each checkout."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustHighlights.map((item) => (
            <article
              key={item.label}
              className="rounded-xl border border-orange-200 bg-white/80 p-4"
            >
              <p className="text-2xl font-black text-orange-600">{item.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-700">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-teal-100 bg-surface p-6 sm:p-8">
        <SectionHeading
          eyebrow="Plan Better"
          title="Travel Smart Tips"
          description="Simple habits that reduce missed departures and increase successful bookings."
        />
        <ul className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
          <li className="rounded-lg bg-surface-soft p-3">
            Book at least 24 hours early for weekend routes.
          </li>
          <li className="rounded-lg bg-surface-soft p-3">
            Use route filters by transport type for faster comparison.
          </li>
          <li className="rounded-lg bg-surface-soft p-3">
            Complete payment only after vendor acceptance.
          </li>
          <li className="rounded-lg bg-surface-soft p-3">
            Keep your profile details updated for smooth boarding verification.
          </li>
        </ul>
      </section>
    </div>
  );
}
