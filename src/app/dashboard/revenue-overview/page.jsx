import { revenueStats } from "../../../data/dashboardVendorData";

export default function RevenueOverviewPage() {
  const soldRatio = Math.min(
    100,
    Math.round((revenueStats.totalSold / revenueStats.totalAdded) * 100),
  );

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Revenue Overview</h1>
      <p className="mt-2 text-sm text-slate-600">
        Sales metrics for vendor performance and ticket conversion.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Total Tickets Added</p>
          <p className="mt-1 text-2xl font-black text-foreground">{revenueStats.totalAdded}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Total Sold</p>
          <p className="mt-1 text-2xl font-black text-foreground">{revenueStats.totalSold}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Total Revenue</p>
          <p className="mt-1 text-2xl font-black text-brand-strong">BDT {revenueStats.totalRevenue}</p>
        </article>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-700">Sales Progress</p>
        <div className="mt-2 h-3 w-full rounded-full bg-slate-200">
          <div className="h-3 rounded-full bg-brand" style={{ width: `${soldRatio}%` }} />
        </div>
        <p className="mt-2 text-sm text-slate-600">{soldRatio}% of added tickets sold</p>
      </div>
    </section>
  );
}
