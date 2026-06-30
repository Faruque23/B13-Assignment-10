import { userProfile } from "../../../data/dashboardUserData";

export default function UserProfilePage() {
  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">User Profile</h1>
      <p className="mt-2 text-sm text-slate-600">
        Personal account information used for booking verification.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Name</p>
          <p className="mt-1 text-base font-bold text-foreground">{userProfile.name}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Email</p>
          <p className="mt-1 text-base font-bold text-foreground">{userProfile.email}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Phone</p>
          <p className="mt-1 text-base font-bold text-foreground">{userProfile.phone}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Location</p>
          <p className="mt-1 text-base font-bold text-foreground">{userProfile.city}</p>
        </article>
      </div>
    </section>
  );
}
