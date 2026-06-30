"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const saved = window.localStorage.getItem("tb-auth-user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      window.localStorage.setItem("tb-auth-user", JSON.stringify(user));
      return;
    }

    window.localStorage.removeItem("tb-auth-user");
  }, [user]);

  const loginAsDemo = (role = "user") => {
    setUser({
      name: role === "admin" ? "Demo Admin" : role === "vendor" ? "Demo Vendor" : "Demo User",
      email: `${role}@ticketbari.dev`,
      role,
    });
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loginAsDemo,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
