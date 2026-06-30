"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "All Tickets", href: "/tickets" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    return window.localStorage.getItem("tb-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    window.localStorage.setItem("tb-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-teal-100 bg-surface/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-extrabold text-white">
            TB
          </span>
          <span>TicketBari</span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium ${
                  pathname === item.href
                    ? "text-brand-strong"
                    : "text-slate-700 hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-teal-200 bg-surface-soft px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          {isAuthenticated ? (
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full border border-teal-100 bg-surface-soft px-2 py-1"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {user.name.slice(0, 1)}
                </span>
                <span className="pr-2 text-sm font-medium">{user.name}</span>
              </button>
              <div className="invisible absolute right-0 top-full z-10 mt-2 w-40 rounded-lg border border-teal-100 bg-surface p-2 opacity-0 shadow-sm transition group-hover:visible group-hover:opacity-100">
                <Link
                  href="/dashboard"
                  className="block rounded-md px-2 py-2 text-sm hover:bg-surface-soft"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="block w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-soft"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-teal-200 px-4 py-2 text-sm font-semibold text-brand-strong hover:bg-surface-soft"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-strong"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.06em]">
            {isOpen ? "Close" : "Menu"}
          </span>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-teal-100 bg-surface md:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2 py-2 text-sm font-medium ${
                  pathname === item.href
                    ? "bg-surface-soft text-brand-strong"
                    : "text-slate-700 hover:bg-surface-soft hover:text-brand"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-2 rounded-md border border-teal-200 px-3 py-2 text-center text-sm font-semibold text-brand-strong"
            >
              Switch to {theme === "light" ? "Dark" : "Light"} mode
            </button>
            {isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dashboard"
                  className="rounded-md border border-teal-200 px-3 py-2 text-center text-sm font-semibold text-brand-strong"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-md bg-brand px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  className="rounded-md border border-teal-200 px-3 py-2 text-center text-sm font-semibold text-brand-strong"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-md bg-brand px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
