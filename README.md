# Bookora

Bookora is a simple appointment-booking MVP for small service businesses:
salons, barber shops, consultants and independent beauty professionals.

A business publishes a public booking page, customers book a real available
time as guests, and the owner manages appointments from a private dashboard.

Built with Next.js (App Router), React, Tailwind CSS and Supabase
(PostgreSQL + Auth).

## What is included

- Marketing site: home, features, how it works, pricing, FAQ, contact, privacy
  and terms.
- Supabase Auth flows: sign up, log in, email confirmation, password reset.
- Business onboarding: profile, public slug, category, timezone and currency.
- Service management: create, edit, hide/reactivate, price and duration.
- Weekly opening hours with closed days.
- Public booking page at `/book/[slug]` with a four-step booking widget.
- Availability API backed by opening hours, service duration, confirmed
  appointments, a 15-minute slot interval, 15-minute minimum notice and a
  30-day horizon.
- Transactional booking creation through a PostgreSQL function with an
  exclusion constraint, so two customers cannot book the same time.
- Dashboard with counts, next appointments, setup checklist and booking link.
- Appointment list (upcoming, past, cancelled, all) and detail view with
  cancel and complete actions.
- Public confirmation page using an opaque UUID token.
- Row Level Security on every tenant table.

Deliberately out of scope for this release: online payments, Mobile Money,
staff calendars, customer accounts, SMS/WhatsApp notifications, recurring
appointments and one-off date closures.

## Prerequisites

- Node.js 20.12 or newer (the seed script uses `process.loadEnvFile`).
- npm.
- A Supabase project (free tier is fine).

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in the values from Supabase → Project Settings → API:

   | Variable | Purpose |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon/publishable key |
   | `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used by the public booking flow |
   | `NEXT_PUBLIC_SITE_URL` | Canonical app URL (auth emails, copy-link) |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Address shown on the marketing site |

4. Apply the database migrations. With the Supabase CLI linked to your project:

   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```

   Or paste `supabase/migrations/0001_init.sql` into the Supabase SQL editor and
   run it. If the tables already exist but API requests return
   `42501 permission denied for table ...`, also run
   `supabase/migrations/0002_grants.sql`; it is idempotent.

5. In Supabase Auth settings, add your app URLs to the redirect allow list:

   - Site URL: `http://localhost:3005`
   - Redirect: `http://localhost:3005/auth/callback`

6. Start the development server (it listens on port 3005):

   ```bash
   npm run dev
   ```

7. Open <http://localhost:3005>. If credentials are missing, the app points to
   `/setup` with the exact steps rather than crashing.

## Demo data

After the migration is applied:

```bash
npm run seed
```

This creates (or refreshes) a published demo business called **Kampala Cuts**
with services, opening hours, customers and appointments.

- Owner login: `owner@bookora.test`
- Password: `bookora-demo-1234`
- Booking page: `/book/kampala-cuts`

Override the owner credentials with `SEED_OWNER_EMAIL` and
`SEED_OWNER_PASSWORD`. The script is idempotent and must be run with the
service role key available.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript with `--noEmit` |
| `npm run seed` | Seed the demo business |

## Project structure

```text
src/
  app/
    (auth)/             Sign up, log in, password reset
    (marketing)/        Public marketing pages
    app/                Authenticated dashboard
    actions/            Server actions (auth, business, services, hours, appointments)
    api/                Availability and booking route handlers
    auth/               Supabase auth callback/confirm routes
    book/[slug]/        Public booking page
    booking/confirmation/[token]/
    setup/              Connection checklist when env is missing
  components/           UI, dashboard, marketing and brand components
  lib/
    bookings.ts         Public business, availability and booking reads/writes
    appointments.ts     Dashboard appointment queries and status changes
    time.ts             Timezone, slot generation and horizon logic
    validation.ts       Zod schemas shared by forms, actions and APIs
    supabase/           Browser-safe server client and service-role admin client
    types/              Hand-written Supabase database types
supabase/migrations/    SQL schema, RLS policies and create_booking function
scripts/seed.mjs        Demo data seeder
```

## How booking safety works

Availability shown in the browser is informational. When a customer submits:

1. The server validates the request, service, opening hours, booking horizon
   and minimum notice.
2. `create_booking` takes a per-business advisory lock and checks for
   overlapping confirmed appointments inside a transaction.
3. A PostgreSQL exclusion constraint on the appointment time range is the final
   guarantee. Overlapping confirmed appointments are rejected even if the
   advisory lock is bypassed.
4. Cancelled appointments do not block time; completed appointments remain in
   history without blocking new bookings.

## Environment notes

- Default timezone is `Africa/Kampala`; default currency is `UGX`. Both are
  configurable per business.
- The dashboard uses a user-scoped Supabase client protected by RLS. The public
  booking surface uses a service-role client on the server only and never
  exposes the key to the browser.
- The in-memory rate limiter (`src/lib/rate-limit.ts`) is intentionally simple
  for the MVP. Replace it with a shared store before running multiple instances.
- If you deploy behind a host you control, make sure `NEXT_PUBLIC_SITE_URL` and
  the Supabase redirect allow list use the production domain.

## Deploying

Bookora is a standard Next.js app. Set the same environment variables in your
hosting provider, apply the migration to the production Supabase project, and
add the production callback URL (`https://your-domain/auth/callback`) to the
Supabase redirect allow list.
