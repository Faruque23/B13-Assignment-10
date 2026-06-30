import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "All Tickets", href: "/tickets" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Support", href: "/support" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-teal-100 bg-surface text-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-black text-white">
              TB
            </span>
            <span>TicketBari</span>
          </div>
          <p className="text-sm text-slate-600">
            Reserve bus, train, launch, and flight tickets with one profile and
            real-time booking status updates.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brand-strong">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>Dhaka, Bangladesh</li>
            <li>support@ticketbari.com</li>
            <li>+880 1712-123456</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
            Payments
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
            {[
              "Visa",
              "Mastercard",
              "Stripe",
              "Nagad",
              "bKash",
              "Rocket",
            ].map((item) => (
              <span
                key={item}
                className="rounded-md border border-slate-200 bg-surface-soft px-2 py-2 text-center"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-teal-100 px-4 py-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} TicketBari. All rights reserved.
      </div>
    </footer>
  );
}
