"use client";

import { useState } from "react";
import { managedUsers } from "../../../data/dashboardAdminData";

export default function ManageUsersPage() {
  const [users, setUsers] = useState(managedUsers);

  const updateRole = (id, role) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, role } : user)),
    );
  };

  const markFraud = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id && user.role === "vendor" ? { ...user, fraud: true } : user,
      ),
    );
  };

  return (
    <section className="rounded-2xl border border-teal-100 bg-surface p-6">
      <h1 className="text-2xl font-black text-foreground">Manage Users</h1>
      <p className="mt-2 text-sm text-slate-600">
        Assign roles and mark vendor accounts as fraud to block ticket activity.
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-soft text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Fraud</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-slate-200">
                <td className="px-4 py-3 text-slate-700">{user.name}</td>
                <td className="px-4 py-3 text-slate-700">{user.email}</td>
                <td className="px-4 py-3 capitalize text-brand-strong">{user.role}</td>
                <td className="px-4 py-3 text-slate-700">{user.fraud ? "Yes" : "No"}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => updateRole(user.id, "admin")}
                      className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold"
                    >
                      Make Admin
                    </button>
                    <button
                      type="button"
                      onClick={() => updateRole(user.id, "vendor")}
                      className="rounded-md border border-slate-200 px-2 py-1 text-xs font-semibold"
                    >
                      Make Vendor
                    </button>
                    <button
                      type="button"
                      disabled={user.role !== "vendor"}
                      onClick={() => markFraud(user.id)}
                      className="rounded-md bg-rose-600 px-2 py-1 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      Mark Fraud
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
