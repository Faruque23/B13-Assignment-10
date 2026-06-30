"use client";

import { useMemo, useState } from "react";
import SectionHeading from "../../components/home/SectionHeading";
import TicketCard from "../../components/home/TicketCard";
import { allTickets } from "../../data/tickets";

const PAGE_SIZE = 6;

export default function AllTicketsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [sortByPrice, setSortByPrice] = useState("none");
  const [page, setPage] = useState(1);

  const transportTypes = useMemo(() => {
    return ["all", ...new Set(allTickets.map((ticket) => ticket.type.toLowerCase()))];
  }, []);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    const result = allTickets.filter((ticket) => {
      const route = `${ticket.from} ${ticket.to}`.toLowerCase();
      const routeMatch = keyword.length === 0 || route.includes(keyword);
      const typeMatch = type === "all" || ticket.type.toLowerCase() === type;
      return routeMatch && typeMatch;
    });

    if (sortByPrice === "asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }

    if (sortByPrice === "desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [query, type, sortByPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  const onFilterChange = (handler) => (event) => {
    handler(event.target.value);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setType("all");
    setSortByPrice("none");
    setPage(1);
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Browse"
        title="All Approved Tickets"
        description="Search by route, filter by transport type, and sort by price to find your best option quickly."
      />

      <div className="mb-6 grid gap-3 rounded-2xl border border-teal-100 bg-surface p-4 md:grid-cols-3">
        <label className="text-sm font-medium text-slate-700">
          Search From-To
          <input
            type="text"
            value={query}
            onChange={onFilterChange(setQuery)}
            placeholder="e.g. Dhaka Cox's"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-[var(--ring)]"
          />
        </label>

        <label className="text-sm font-medium text-slate-700">
          Transport Type
          <select
            value={type}
            onChange={onFilterChange(setType)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-[var(--ring)]"
          >
            {transportTypes.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Sort By Price
          <select
            value={sortByPrice}
            onChange={onFilterChange(setSortByPrice)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-[var(--ring)]"
          >
            <option value="none">Default</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </label>
      </div>

      <div className="mb-4 flex items-center justify-between rounded-xl border border-teal-100 bg-surface p-3">
        <p className="text-sm text-slate-600">Matched tickets: {filtered.length}</p>
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700"
        >
          Reset Filters
        </button>
      </div>

      {paginated.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {paginated.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
          <h2 className="text-lg font-bold text-amber-700">No tickets matched</h2>
          <p className="mt-2 text-sm text-amber-700">
            Try a different route keyword, transport type, or price sorting option.
          </p>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between rounded-xl border border-teal-100 bg-surface p-3">
        <p className="text-sm text-slate-600">
          Showing page {currentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
