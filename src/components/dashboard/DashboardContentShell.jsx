"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

const roleRoutes = {
  user: [
    { label: "User Profile", href: "/dashboard/user-profile" },
    { label: "My Booked Tickets", href: "/dashboard/my-booked-tickets" },
    { label: "Transaction History", href: "/dashboard/transaction-history" },
  ],
  vendor: [
    { label: "Vendor Profile", href: "/dashboard/vendor-profile" },
    { label: "Add Ticket", href: "/dashboard/add-ticket" },
    { label: "My Added Tickets", href: "/dashboard/my-added-tickets" },
    { label: "Requested Bookings", href: "/dashboard/requested-bookings" },
    { label: "Revenue Overview", href: "/dashboard/revenue-overview" },
  ],
  admin: [
    { label: "Admin Profile", href: "/dashboard/admin-profile" },
    { label: "Manage Tickets", href: "/dashboard/manage-tickets" },
    { label: "Manage Users", href: "/dashboard/manage-users" },
    { label: "Advertise Tickets", href: "/dashboard/advertise-tickets" },
  ],
};

export function DashboardOverview() {
  const { user } = useAuth();
  const links = roleRoutes[user?.role] || [];

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-teal-100 bg-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-strong">
          {user?.role || "user"} dashboard
        </p>
        <h1 className="mt-2 text-3xl font-black text-foreground">Welcome, {user?.name}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Access your role modules from below. Pages are guarded based on your current role.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-teal-100 bg-surface p-4 hover:border-brand"
          >
            <h2 className="text-base font-bold text-foreground">{item.label}</h2>
            <p className="mt-1 text-sm text-slate-600">Open {item.label.toLowerCase()} module.</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function DashboardPageTemplate({ title, description }) {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </section>
  );
}

export function DashboardFrame({ children }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const links = roleRoutes[user?.role] || [];

  const allowed = new Set(links.map((item) => item.href));
  const onDashboardRoot = pathname === "/dashboard";
  const canAccess = onDashboardRoot || allowed.has(pathname);

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <aside className="h-fit rounded-2xl border border-teal-100 bg-surface p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-strong">Modules</p>
        <nav className="mt-3 space-y-2">
          <Link
            href="/dashboard"
            className={`block rounded-md px-3 py-2 text-sm font-medium ${
              onDashboardRoot ? "bg-surface-soft text-brand-strong" : "text-slate-700 hover:bg-surface-soft"
            }`}
          >
            Dashboard Home
          </Link>
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                pathname === item.href ? "bg-surface-soft text-brand-strong" : "text-slate-700 hover:bg-surface-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div>
        {canAccess ? (
          children
        ) : (
          <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
            <h1 className="text-xl font-bold text-rose-700">Access denied for this route</h1>
            <p className="mt-2 text-sm text-rose-700">
              Switch to a matching role from login demo options or choose a route from your module list.
            </p>
          </section>
        )}
      </div>
    </section>
  );
}
