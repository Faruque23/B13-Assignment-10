# TicketBari Client

TicketBari is an online ticket booking platform where users can browse and book bus, train, launch, and flight tickets from one interface.

## Purpose

This client app provides:

- Public browsing for approved tickets
- Protected ticket details and booking flow
- Role-based dashboard foundation for user, vendor, and admin
- Responsive UI with consistent design system and loading/error states

## Live URL

Add your deployed client URL here after deployment.

## Key Features (Current Progress)

- Sticky responsive navbar with mobile menu and route highlighting
- Theme toggle foundation (light/dark)
- Home page with hero, advertised tickets section (6), latest tickets section, and two custom sections
- All Tickets page with search by from-to, transport type filter, price sorting, and pagination
- Ticket details page with countdown and booking modal validation rules
- Global loading spinner and custom 404 route
- Persistent footer with required content blocks

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4

## NPM Packages Used

- next
- react
- react-dom
- tailwindcss
- @tailwindcss/postcss
- eslint
- eslint-config-next

## Environment Variables

Create a `.env.local` file for client-side configuration.

Expected variables (example names):

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_IMGBB_KEY`
- `NEXT_PUBLIC_AUTH_GOOGLE_CLIENT_ID`

API utilities are prepared in `src/lib/apiClient.js` to connect auth, tickets, bookings, and payments endpoints.

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000
