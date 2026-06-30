"use client";

import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { DashboardFrame } from "../../components/dashboard/DashboardContentShell";

export default function DashboardLayout({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 pb-14 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h1 className="text-2xl font-black text-amber-700">Login required</h1>
          <p className="mt-2 text-sm text-amber-700">
            This dashboard is protected. Please login first to continue.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Go to Login
          </Link>
        </div>
      </section>
    );
  }

  return <DashboardFrame>{children}</DashboardFrame>;
}