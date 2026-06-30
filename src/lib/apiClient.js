const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "API request failed");
  }

  return response.json();
}

export const api = {
  auth: {
    login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
    register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  },
  tickets: {
    list: (query = "") => request(`/tickets${query ? `?${query}` : ""}`),
    details: (id) => request(`/tickets/${id}`),
  },
  bookings: {
    create: (payload, token) =>
      request("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }),
    myBookings: (token) =>
      request("/bookings/my", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }),
  },
  payments: {
    createIntent: (payload, token) =>
      request("/payments/create-intent", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }),
  },
};
