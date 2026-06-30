"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { loginAsDemo } = useAuth();

  const handleRegister = () => {
    loginAsDemo("user");
    router.push("/");
  };

  return (
    <section className="mx-auto w-full max-w-md px-4 pb-14 pt-10 sm:px-6">
      <div className="rounded-2xl border border-teal-100 bg-surface p-6 shadow-sm">
        <h1 className="text-2xl font-black text-foreground">Create Account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Register with name, email, and password. New users are auto-logged in
          after successful registration.
        </p>

        <form className="mt-5 space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Full Name
            <input
              type="text"
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              type="password"
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-brand"
            />
          </label>
          <button
            type="button"
            onClick={handleRegister}
            className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link href="/login" className="font-semibold text-brand-strong">Login</Link>
        </p>
      </div>
    </section>
  );
}
