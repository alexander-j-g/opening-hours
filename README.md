# Opening Hours - Space Booking Platform

## Overview

Opening Hours is a space booking web application that enables users to discover, filter, and rent spaces by the hour rather than long-term commitments. The platform serves three distinct audiences: cities/policymakers, landlords/property owners, and general users seeking temporary spaces for activities like workshops, meetings, photo shoots, pop-up shops, and creative projects.

## Getting started

```bash
cp .env.example .env   # fill in DATABASE_URL and SESSION_SECRET
npm install
npm run db:push        # apply the schema to the database
npm run dev            # development (Vite + Express on PORT, default 5000)
```

Production:

```bash
npm run build
NODE_ENV=production npm run start
```

Required environment variables (see `.env.example`): `DATABASE_URL`, `SESSION_SECRET`; optional: `PORT` (default 5000), `NODE_ENV`. The app runs on any standard Node host (Railway, Render, Fly.io, ...) — there are no platform-specific dependencies.

Note: the `sessions` table is not managed by Drizzle migrations alone — it is defined in `shared/schema.ts` and created by `npm run db:push`.

## System Architecture

### Frontend
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state, React hooks for local state
- **Styling**: Tailwind CSS; Radix UI primitives with shadcn/ui components
- **Maps**: Leaflet.js with OpenStreetMap tiles (no API key required)
- **Forms**: React Hook Form with Zod validation

### Backend
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL via Drizzle ORM (standard `pg` driver; works with Neon, Railway, local Postgres, ...)
- **API**: RESTful endpoints for spaces, bookings, users, newsletter
- **Sessions**: `express-session` with PostgreSQL session store (`connect-pg-simple`), 1-week TTL

### Authentication
- **Local email/password auth** (`server/localAuth.ts`)
- Passwords hashed with bcryptjs (cost 12), never stored in plaintext
- Passport.js LocalStrategy; session-cookie based
- Routes: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/user`
- Login/register endpoints are rate-limited (10 requests / 15 min per IP)
- Frontend pages: `/login`, `/register`

### Database tables
- `users` (UUID id, unique email, password_hash, optional name/profile image)
- `spaces` (location, JSONB features/permissions, pricing, availability)
- `bookings` (user ↔ space, time slots, status, price)
- `sessions` (express-session storage)
- `newsletters` (email subscriptions)
- `inquiries` (requests from the landing page forms)

### Landing page
- Texts in German, English and Italian: `client/src/lib/landing-content.ts`
- Facts (address, hosting, pop-up date, number of spaces, pricing): `client/src/lib/site.ts`
- Styles: `client/src/landing.css`, images: `client/public/landing/`
- Before publishing: fill in `address` and `hosting` in `site.ts` (yellow gaps on `/impressum` and `/datenschutz` in development; left out in production),
  run `npm install` and `npm run db:push`, and set `SMTP_URL` and `NOTIFY_EMAIL` to get inquiries by email

### Build & deployment
- Frontend built with Vite to `dist/public`, backend bundled with ESBuild to `dist/index.js`
- Single port serves both API and client; `PORT` is read from the environment
- Secure (HTTPS-only) cookies in production, plain HTTP allowed in development
