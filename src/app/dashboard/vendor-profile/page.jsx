import { vendorProfile } from "../../../data/dashboardVendorData";

export default function VendorProfilePage() {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Vendor Profile</h1>
      <p className="mt-2 text-sm text-slate-600">
        Vendor identity used for ticket publishing and booking management.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Vendor Name</p>
          <p className="mt-1 text-base font-bold text-foreground">{vendorProfile.name}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Email</p>
          <p className="mt-1 text-base font-bold text-foreground">{vendorProfile.email}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Agency</p>
          <p className="mt-1 text-base font-bold text-foreground">{vendorProfile.agency}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Phone</p>
          <p className="mt-1 text-base font-bold text-foreground">{vendorProfile.phone}</p>
        </article>
      </div>
    </section>
  );
}
