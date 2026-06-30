export const userProfile = {
  name: "Demo User",
  email: "user@ticketbari.dev",
  phone: "+880 1700-111222",
  role: "user",
  city: "Dhaka",
};

export const bookedTickets = [
  {
    id: "bk-1001",
    title: "Dhaka to Cox's Bazar",
    image:
      "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?auto=format&fit=crop&w=1200&q=80",
    from: "Dhaka",
    to: "Cox's Bazar",
    departure: "2026-07-04T21:30:00",
    quantity: 2,
    total: 2900,
    status: "accepted",
  },
  {
    id: "bk-1002",
    title: "Rajshahi to Dhaka",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    from: "Rajshahi",
    to: "Dhaka",
    departure: "2026-07-07T06:20:00",
    quantity: 1,
    total: 870,
    status: "pending",
  },
  {
    id: "bk-1003",
    title: "Barisal to Dhaka",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    from: "Barisal",
    to: "Dhaka",
    departure: "2026-06-20T22:00:00",
    quantity: 3,
    total: 2280,
    status: "rejected",
  },
];

export const transactionHistory = [
  {
    id: "tx_981273910",
    amount: 2900,
    ticketTitle: "Dhaka to Cox's Bazar",
    date: "2026-06-29T19:22:00",
  },
  {
    id: "tx_891120874",
    amount: 5120,
    ticketTitle: "Dhaka to Saidpur",
    date: "2026-06-27T14:10:00",
  },
];
