export const adminProfile = {
  name: "Demo Admin",
  email: "admin@ticketbari.dev",
  permissions: [
    "Approve or reject vendor tickets",
    "Promote users to admin or vendor",
    "Mark vendors as fraud",
    "Manage advertised ticket slots",
  ],
};

export const moderationTickets = [
  {
    id: "mt-1",
    title: "Dhaka to Cox's Bazar",
    vendor: "Skyline Travels",
    status: "pending",
  },
  {
    id: "mt-2",
    title: "Khulna to Dhaka",
    vendor: "RiverLine Co.",
    status: "pending",
  },
  {
    id: "mt-3",
    title: "Sylhet to Dhaka",
    vendor: "North Rail",
    status: "approved",
  },
];

export const managedUsers = [
  {
    id: "u-1",
    name: "Rahim Khan",
    email: "rahim@example.com",
    role: "user",
    fraud: false,
  },
  {
    id: "u-2",
    name: "Skyline Travels",
    email: "vendor@skyline.com",
    role: "vendor",
    fraud: false,
  },
  {
    id: "u-3",
    name: "Niloy Das",
    email: "niloy@example.com",
    role: "vendor",
    fraud: true,
  },
];

export const advertiseCandidates = [
  {
    id: "ad-1",
    title: "Dhaka to Chattogram",
    approved: true,
  },
  {
    id: "ad-2",
    title: "Dhaka to Khulna",
    approved: true,
  },
  {
    id: "ad-3",
    title: "Barisal to Dhaka",
    approved: true,
  },
  {
    id: "ad-4",
    title: "Dhaka to Sylhet",
    approved: true,
  },
  {
    id: "ad-5",
    title: "Rajshahi to Dhaka",
    approved: true,
  },
  {
    id: "ad-6",
    title: "Dhaka to Saidpur",
    approved: true,
  },
  {
    id: "ad-7",
    title: "Comilla to Dhaka",
    approved: true,
  },
];
