import { adminProfile } from "../../../data/dashboardAdminData";

export default function AdminProfilePage() {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Admin Profile</h1>
      <p className="mt-2 text-sm text-slate-600">Administrative identity and platform permissions.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Name</p>
          <p className="mt-1 text-base font-bold text-foreground">{adminProfile.name}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Email</p>
          <p className="mt-1 text-base font-bold text-foreground">{adminProfile.email}</p>
        </article>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 p-4">
        <p className="text-sm font-semibold text-slate-700">Permissions</p>
        <ul className="mt-2 space-y-2 text-sm text-slate-700">
          {adminProfile.permissions.map((permission) => (
            <li key={permission} className="rounded-md bg-surface-soft px-3 py-2">
              {permission}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
