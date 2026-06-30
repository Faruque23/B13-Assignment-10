export const vendorProfile = {
  name: "Demo Vendor",
  email: "vendor@ticketbari.dev",
  agency: "Skyline Travels",
  phone: "+880 1811-223344",
};

export const vendorTickets = [
  {
    id: "vd-1",
    title: "Dhaka to Khulna",
    from: "Dhaka",
    to: "Khulna",
    type: "Bus",
    price: 990,
    quantity: 20,
    status: "approved",
  },
  {
    id: "vd-2",
    title: "Dhaka to Sylhet",
    from: "Dhaka",
    to: "Sylhet",
    type: "Train",
    price: 980,
    quantity: 24,
    status: "pending",
  },
  {
    id: "vd-3",
    title: "Barisal to Dhaka",
    from: "Barisal",
    to: "Dhaka",
    type: "Launch",
    price: 760,
    quantity: 54,
    status: "rejected",
  },
];

export const bookingRequests = [
  {
    id: "rq-101",
    ticketTitle: "Dhaka to Khulna",
    customer: "Asif Rahman",
    quantity: 2,
    total: 1980,
    status: "pending",
  },
  {
    id: "rq-102",
    ticketTitle: "Dhaka to Sylhet",
    customer: "Nusrat Jahan",
    quantity: 1,
    total: 980,
    status: "pending",
  },
];

export const revenueStats = {
  totalAdded: 38,
  totalSold: 22,
  totalRevenue: 54240,
};
