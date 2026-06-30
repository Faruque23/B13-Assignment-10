"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { loginAsDemo } = useAuth();

  const handleDemoLogin = (role) => {
    loginAsDemo(role);
    router.push("/dashboard");
  };

  return (
    <section className="mx-auto w-full max-w-md px-4 pb-14 pt-10 sm:px-6">
      <div className="rounded-2xl border border-teal-100 bg-surface p-6 shadow-sm">
        <h1 className="text-2xl font-black text-foreground">Welcome Back</h1>
        <p className="mt-2 text-sm text-slate-600">
          Login with email and password. Google sign-in will be connected with
          BetterAuth integration.
        </p>

        <form className="mt-5 space-y-4">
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
            onClick={() => handleDemoLogin("user")}
            className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
          >
            Login as User (Demo)
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin("vendor")}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            Login as Vendor (Demo)
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin("admin")}
            className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
          >
            Login as Admin (Demo)
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          New here? <Link href="/register" className="font-semibold text-brand-strong">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
