const sections = [
  "User Profile",
  "My Booked Tickets",
  "Transaction History",
  "Vendor Profile",
  "Add Ticket",
  "My Added Tickets",
  "Requested Bookings",
  "Revenue Overview",
  "Admin Profile",
  "Manage Tickets",
  "Manage Users",
  "Advertise Tickets",
];

export default function DashboardPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8">
      <header className="rounded-2xl border border-teal-100 bg-surface p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-strong">
          Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-black text-foreground">Role-Based Workspace</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          This dashboard shell is ready for user, vendor, and admin routes. Each
          module will be connected to protected APIs and role checks.
        </p>
      </header>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <article
            key={section}
            className="rounded-xl border border-teal-100 bg-surface p-4"
          >
            <h2 className="text-base font-bold text-foreground">{section}</h2>
            <p className="mt-1 text-sm text-slate-600">
              Upcoming implementation task for this dashboard feature.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
