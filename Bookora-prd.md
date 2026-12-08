# Appointment Booking Platform — Product Requirements Document (PRD)

**Document version:** 1.0  
**Status:** Initial MVP specification  
**Product type:** Multi-tenant SaaS web application  
**Primary users:** Small service businesses and their customers  
**Initial business examples:** Salons, barber shops, consultants, beauty professionals  
**Target launch:** Web-first, responsive on mobile and desktop

---

## 1. Product overview

### 1.1 Product vision

Build a simple, self-service appointment booking platform that helps small service businesses accept bookings online and manage appointments from one place.

A business owner creates an account, sets up a business profile, adds services, defines working hours, publishes a public booking page, and shares its link. Customers open that page, choose a service and available time, provide their contact details, and book without creating an account.

The product has three connected experiences:

1. **Marketing website:** Explains the product and encourages business owners to register.
2. **Business application:** Lets business owners configure their business and manage appointments.
3. **Customer booking experience:** Lets customers book through a public business-specific page.

### 1.2 Problem statement

Many small service businesses coordinate appointments manually using phone calls, WhatsApp messages, social media messages, paper diaries, or spreadsheets. This can cause:

- Repeated back-and-forth communication to find a suitable time.
- Time spent responding to booking enquiries.
- Missed, forgotten, or overlapping appointments.
- Difficulty accepting bookings outside business hours.
- Appointment information being spread across different channels.
- No simple public page showing services and booking availability.

### 1.3 Proposed solution

Provide each business with a simple public booking page and a private dashboard.

The booking page displays the business profile, active services, prices, durations, and available appointment times. The dashboard allows the owner to manage business information, services, working hours, and appointments.

### 1.4 Product value proposition

**Help service businesses get online bookings and manage appointments easily.**

Suggested marketing message:

> Create your booking page, share your link, and let customers book appointments online.

### 1.5 Target users

| User type | Description | Main need |
|---|---|---|
| Salon owner | Owns or operates a hair or beauty salon | Accept and manage appointments |
| Barber | Individual barber or barber shop owner | Let customers book haircut times |
| Consultant | Independent professional offering consultations | Schedule client sessions |
| Beauty professional | Makeup artist, nail technician, or similar provider | Show services and accept bookings |
| Customer | Person looking to book a service | Find a suitable service and time quickly |

### 1.6 Product objectives

The MVP must enable a business owner to:

1. Create an account and log in securely.
2. Set up a business profile.
3. Add and manage services, including price and duration.
4. Configure regular business opening hours.
5. Publish a unique public booking page.
6. Share the booking page link.
7. View and manage appointments.

The MVP must enable a customer to:

1. Open a public booking page.
2. View the business and its active services.
3. Select a service, date, and available time.
4. Enter contact information.
5. Submit a booking and receive confirmation.

### 1.7 MVP success definition

The MVP is successful when a real business can independently set itself up, publish its booking page, share the link, receive a valid customer booking, and manage that booking in its dashboard without developer assistance.

---

## 2. Product scope

The MVP consists of three modules.

### 2.1 Module A — Marketing website

A public website that introduces the product, explains its benefits, answers common questions, and directs business owners to sign up or log in.

### 2.2 Module B — Business dashboard

A private, authenticated application where business owners manage their business profile, services, availability, and appointments.

### 2.3 Module C — Customer booking system

A public, mobile-friendly booking experience. Customers do not need to register or log in.

---

## 3. Core features

### 3.1 Business account and authentication

**Requirements**

- Business owner can register with name, email, and password.
- Business owner can log in and log out.
- Email addresses must be unique.
- Passwords must be handled by a secure authentication provider; never store plaintext passwords.
- Password reset should be supported by the authentication provider.
- Protected dashboard pages must require authentication.
- A user must only access businesses and records they are authorized to manage.

**Priority:** Must have.

### 3.2 Business profile

A business owner can create and edit:

- Business name.
- Public URL slug.
- Business type/category.
- Short description.
- Contact phone number.
- Contact email.
- Business address or location.
- Timezone.
- Optional logo or profile image, if straightforward to implement.

The business profile is displayed on the public booking page.

**Priority:** Must have.

### 3.3 Service management

A business owner can:

- Add a service.
- Edit a service.
- Deactivate or reactivate a service.
- Set the service name.
- Add an optional description.
- Set the service duration in minutes.
- Set the service price and currency.

Only active services should be displayed to customers.

Do not hard-delete a service that is referenced by historical appointments. Prefer an `is_active` flag or soft deletion.

**Priority:** Must have.

### 3.4 Business availability

A business owner can configure weekly opening hours:

- Day of week.
- Open or closed.
- Opening time.
- Closing time.

The business should be able to mark a day as closed.

For the initial MVP, use one shared calendar and one bookable resource per business. Do not implement staff-specific calendars or multiple employee schedules.

**Priority:** Must have.

### 3.5 Public booking page

Each business receives a unique URL, for example:

`https://yourproduct.com/book/business-name`

The page should show:

- Business name.
- Description.
- Location and contact information, where provided.
- Active services.
- Service descriptions.
- Service durations.
- Prices and currency.
- Booking steps and available dates/times.

The page must work well on mobile devices and must not expose private dashboard or customer information.

**Priority:** Must have.

### 3.6 Customer booking

Customers should be able to book as guests, without creating an account.

The customer flow collects:

- Customer name.
- Phone number.
- Email address (recommended as required for the initial implementation if email confirmation is planned).
- Optional booking note, if included in the final UI.

The system must:

- Validate the selected business and service.
- Verify that the service is active and belongs to that business.
- Calculate valid available time slots.
- Recheck availability on submission.
- Create the appointment safely.
- Prevent overlapping active appointments.
- Display a confirmation page after successful booking.

**Priority:** Must have.

### 3.7 Appointment management

The business owner can:

- View upcoming appointments.
- View past appointments.
- Filter or switch between appointment statuses.
- Open appointment details.
- See customer contact information, selected service, date, start time, and end time.
- Cancel an appointment.
- Mark an appointment as completed.

For the simplest initial experience, bookings are automatically confirmed when successfully created.

**Priority:** Must have.

### 3.8 Booking link sharing

The dashboard should show the public booking URL and provide a copy-link action. The owner can paste the link into WhatsApp, Instagram, Facebook, or other channels.

A native social media integration is not required.

**Priority:** Must have.

---

## 4. User flows

### 4.1 Business owner onboarding flow

1. Owner visits the marketing website.
2. Owner selects **Get Started** or **Create your booking page**.
3. Owner registers with name, email, and password.
4. Owner verifies their email if email verification is enabled.
5. Owner is taken through business setup.
6. Owner enters business name, type, description, contact details, address, and timezone.
7. Owner adds at least one service, including duration and price.
8. Owner configures weekly working hours.
9. Owner reviews and publishes the booking page.
10. System generates a unique public URL.
11. Owner copies and shares the booking link.
12. Owner manages bookings from the dashboard.

The setup experience should make it clear which steps are required before a booking page can be published.

### 4.2 Customer booking flow

1. Customer opens the business's shared booking URL.
2. Customer views the business profile and active services.
3. Customer selects a service.
4. Customer selects a date.
5. System displays available appointment times for that date.
6. Customer selects a time.
7. Customer enters name, phone number, and email.
8. Customer reviews the booking details.
9. Customer submits the booking.
10. Server rechecks availability and creates the booking transactionally.
11. Customer sees a confirmation page with the appointment details.

### 4.3 Business appointment management flow

1. Owner logs in.
2. Owner opens the dashboard or appointments page.
3. Owner sees upcoming appointments.
4. Owner selects an appointment to view details.
5. Owner can cancel it or mark it completed.
6. Dashboard reflects the updated status.

### 4.4 Important flow rules

- Customers do not need accounts.
- Successful bookings are automatically confirmed in the MVP.
- A customer must not be shown unavailable or closed time slots.
- The system must revalidate availability when a booking is submitted; the displayed availability can become stale if another customer books first.
- If the slot is no longer available, show a clear message and ask the customer to select another time.
- A cancelled appointment must no longer block the calendar.
- A completed appointment remains in history and should not block the calendar.

---

## 5. Required pages and routes

### 5.1 Marketing website

| Page | Suggested route | Purpose |
|---|---|---|
| Homepage | `/` | Introduce the product and primary call to action |
| Features | `/features` | Explain product capabilities |
| How it works | `/how-it-works` | Explain setup and booking journeys |
| Pricing | `/pricing` | Explain pricing or pilot offer |
| FAQ | `/faq` | Answer common questions |
| Contact | `/contact` | Provide contact details or enquiry form |
| Sign up | `/signup` | Business registration |
| Login | `/login` | Business authentication |
| Privacy policy | `/privacy` | Explain data handling |
| Terms of service | `/terms` | Explain platform terms |

### 5.2 Business application

| Page | Suggested route | Purpose |
|---|---|---|
| Dashboard | `/app` | Overview and appointment summary |
| Appointments | `/app/appointments` | List and manage bookings |
| Appointment details | `/app/appointments/:id` | View one appointment |
| Services | `/app/services` | List and manage services |
| Add service | `/app/services/new` | Create a service |
| Edit service | `/app/services/:id/edit` | Update a service |
| Availability | `/app/availability` | Configure weekly working hours |
| Booking page settings | `/app/booking-page` | Edit public profile and view/share URL |
| Business settings | `/app/settings` | Edit business details and account settings |

A simple MVP can combine business profile and booking-page settings if that reduces navigation.

### 5.3 Customer-facing pages

| Page | Suggested route | Purpose |
|---|---|---|
| Public business page | `/book/:slug` | Display business profile and services |
| Booking flow | `/book/:slug/appointment` | Select date/time and enter details |
| Booking confirmation | `/booking/confirmation/:id` | Show successful booking details |

The customer booking process may be implemented as one multi-step page rather than multiple independent pages.

### 5.4 Suggested dashboard navigation

Keep primary navigation limited to:

- Dashboard
- Appointments
- Services
- Availability
- Booking page
- Settings

Avoid adding reports, staff, payments, marketing tools, or other sections until they are needed.

---

## 6. Dashboard requirements

### 6.1 Dashboard overview

The dashboard should prioritize useful, simple information:

- Number of upcoming appointments.
- Number of bookings today.
- Number of completed appointments, if easy to calculate.
- A short list of the next appointments.
- A visible booking-page link or prompt to publish the page.

Do not build advanced analytics or complex charts in the MVP.

### 6.2 Appointment list

Each appointment row or card should show:

- Customer name.
- Service.
- Date.
- Start time.
- Status.

Allow basic filtering by upcoming/past or status. A full calendar interface is optional; a clear list view is sufficient for the first release.

### 6.3 Appointment details

Display:

- Customer name.
- Customer phone.
- Customer email.
- Service name.
- Appointment date.
- Start and end time.
- Price snapshot, if stored.
- Appointment status.
- Customer note, if collected.
- Created date/time.

Available actions:

- Cancel appointment.
- Mark completed.

Use a confirmation step for cancellation.

---

## 7. Customer booking page requirements

### 7.1 Business information

Show only public business information:

- Name.
- Description.
- Category.
- Address or location, if supplied.
- Public contact details, if the business chooses to display them.
- Active services.

### 7.2 Service selection

For each service show:

- Name.
- Short description.
- Duration.
- Price and currency.

A customer must select one service before selecting a time.

### 7.3 Date and time selection

- Only allow dates within the booking horizon configured by the product.
- Do not show dates in the past.
- Do not show dates when the business is closed.
- Display available slots based on the service duration and existing appointments.
- Use the business timezone consistently.
- Show times in a clear local format.

For the MVP, a configurable booking horizon is not essential; a simple fixed horizon (for example, the next 30 days) can be used, provided it is documented and consistently enforced.

### 7.4 Customer details

Collect the minimum information required to manage the booking:

- Name.
- Phone.
- Email.

Validate input on both client and server. Normalize phone numbers where practical, but allow international formats.

### 7.5 Confirmation

After a successful booking, show:

- Business name.
- Service.
- Date.
- Start time and end time.
- Customer name.
- Booking reference or confirmation identifier.
- A clear success message.

Do not expose sequential database IDs or allow access to another customer's booking by guessing an identifier. Use an opaque public confirmation token or another appropriately protected mechanism.

---

## 8. Booking and availability logic

This is a core part of the product and must be implemented carefully.

### 8.1 Inputs to availability calculation

Available slots depend on:

1. Business weekly opening hours.
2. Selected service duration.
3. Existing appointments that block time.
4. Selected date.
5. Business timezone.
6. Any configured minimum notice or booking horizon, if implemented.

### 8.2 Basic slot generation

Example:

- Business hours: 9:00 AM–5:00 PM.
- Service duration: 30 minutes.
- Existing appointment: 10:00 AM–10:30 AM.

The system can generate candidate start times that fit within opening hours and do not overlap existing active appointments. The exact slot interval (for example, every 15 or 30 minutes) should be a product setting or a documented default. Keep it consistent.

An appointment is valid only if:

- Its start time is within the business's opening period.
- Its end time is no later than closing time.
- It does not overlap another blocking appointment.
- It is not in the past.
- The service is active and belongs to the selected business.

### 8.3 Preventing double bookings

Availability shown in the browser is informational and can become stale. The server must perform the final check at booking time.

The booking operation should:

1. Validate the request.
2. Load the business and service.
3. Confirm the service belongs to the business and is active.
4. Calculate the end time from the service duration.
5. Verify the requested interval is within business hours.
6. Start a database transaction.
7. Check for overlapping active appointments.
8. Insert the appointment if no conflict exists.
9. Commit the transaction.
10. Return a confirmation result.

Use a PostgreSQL exclusion constraint on a time range per business where appropriate, or equivalent transactional locking/serialization. A simple “check then insert” performed outside a transaction is not sufficient because two simultaneous requests can both pass the check.

Cancelled appointments should not block a time slot. Confirmed appointments block it. If pending status is used in a future version, define explicitly whether it blocks time and for how long.

### 8.4 Timezone handling

- Store appointment instants consistently in UTC (`timestamptz` in PostgreSQL).
- Store each business's IANA timezone, such as `Africa/Kampala`.
- Interpret weekly opening hours in the business's local timezone.
- Display booking times in the business timezone.
- Avoid assuming the server timezone is the business timezone.
- Handle daylight-saving transitions correctly for businesses in regions that observe them.

For an initial Uganda launch, `Africa/Kampala` is a sensible default, but businesses should still have a timezone field so the product can support other regions.

### 8.5 Service duration and appointment snapshots

The service duration determines the appointment end time at the time of booking. Store the appointment's start and end instants. Consider storing a snapshot of the service name, duration, and price on the appointment so later service edits do not rewrite historical appointment details.

### 8.6 Scope simplification

For MVP:

- One shared calendar per business.
- One bookable resource per business.
- No employee-specific schedules.
- No recurring appointments.
- No customer self-service rescheduling.
- No buffer times unless required by early pilot businesses.
- No complex availability exceptions in the first release. If exceptions are necessary, add a simple business-closed date/blocked-time feature as a narrowly scoped enhancement.

---

## 9. Database requirements

Use PostgreSQL. Supabase is a suitable managed option for the MVP.

Use UUID primary keys, foreign keys, timestamps, appropriate indexes, and database-level constraints where possible.

### 9.1 `users` / authentication users

Prefer the authentication provider's managed user table (for example, Supabase Auth) rather than creating a separate password table.

Optional application profile fields:

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key; references auth user |
| `name` | VARCHAR | Owner's display name |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Do not store plaintext passwords. If authentication is managed by Supabase Auth, do not duplicate password hashes in the application profile.

### 9.2 `businesses`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Foreign key to auth user/profile |
| `name` | VARCHAR | Business name |
| `slug` | VARCHAR | Unique public URL slug |
| `category` | VARCHAR | Salon, barber, consultant, etc. |
| `description` | TEXT | Public description |
| `phone` | VARCHAR | Public or contact phone |
| `email` | VARCHAR | Contact email |
| `address` | TEXT | Optional address |
| `timezone` | VARCHAR | IANA timezone |
| `currency` | VARCHAR | ISO currency code, e.g. UGX |
| `is_published` | BOOLEAN | Whether public booking page is live |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Constraints and indexes:

- Unique index on `slug`.
- Index on `user_id`.
- Validate timezone and currency at application level.
- Decide whether the MVP permits one or multiple businesses per owner. The simplest initial policy can be one business per account, while keeping the schema capable of supporting multiple businesses later.

### 9.3 `services`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `business_id` | UUID | Foreign key to businesses |
| `name` | VARCHAR | Service name |
| `description` | TEXT | Optional description |
| `duration_minutes` | INTEGER | Positive duration |
| `price` | NUMERIC(12,2) | Non-negative price |
| `currency` | VARCHAR | ISO currency code, or inherit from business |
| `is_active` | BOOLEAN | Whether customers can book it |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Constraints and indexes:

- Index on `business_id`.
- Require `duration_minutes > 0`.
- Require `price >= 0`.
- Do not hard-delete services referenced by appointments; deactivate them instead.

### 9.4 `business_hours`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `business_id` | UUID | Foreign key to businesses |
| `day_of_week` | SMALLINT | Document convention, e.g. 0=Sunday through 6=Saturday |
| `opening_time` | TIME | Local business time |
| `closing_time` | TIME | Local business time |
| `is_closed` | BOOLEAN | Whether the business is closed that day |

Constraints and indexes:

- Unique constraint on `(business_id, day_of_week)`.
- Validate day-of-week range.
- For open days, closing time must be later than opening time.
- Initial MVP can support one opening interval per day. Multiple intervals (e.g. lunch break) can be added later if needed.

### 9.5 `customers`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `business_id` | UUID | Foreign key to businesses |
| `name` | VARCHAR | Customer name |
| `email` | VARCHAR | Customer email |
| `phone` | VARCHAR | Customer phone |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

A customer record is scoped to a business. For the MVP, customers do not need accounts. Consider a unique or lookup strategy for matching repeat customers within a business, but avoid accidentally merging different people based only on an unreliable field.

### 9.6 `appointments`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `business_id` | UUID | Foreign key to businesses |
| `service_id` | UUID | Foreign key to services |
| `customer_id` | UUID | Foreign key to customers |
| `start_time` | TIMESTAMPTZ | Appointment start instant |
| `end_time` | TIMESTAMPTZ | Appointment end instant |
| `status` | VARCHAR / ENUM | Confirmed, cancelled, completed; pending only if needed |
| `service_name_snapshot` | VARCHAR | Optional historical snapshot |
| `duration_minutes_snapshot` | INTEGER | Optional historical snapshot |
| `price_snapshot` | NUMERIC(12,2) | Optional historical snapshot |
| `currency_snapshot` | VARCHAR | Optional historical snapshot |
| `customer_note` | TEXT | Optional note |
| `public_confirmation_token` | UUID or secure token | Opaque public lookup token; protect appropriately |
| `created_at` | TIMESTAMPTZ | Creation timestamp |
| `updated_at` | TIMESTAMPTZ | Last update |

Constraints and indexes:

- Index on `(business_id, start_time)`.
- Index on `(business_id, status, start_time)`.
- Require `end_time > start_time`.
- Validate appointment service and customer belong to the same business.
- Prevent overlapping active appointments for the same business.
- Use a database exclusion constraint or equivalent safe transaction strategy.
- Avoid exposing raw sequential IDs in public URLs.

### 9.7 Optional future tables

Do not build these unless a real MVP need emerges:

- `business_closures` or `availability_exceptions` for holidays and blocked dates.
- `notifications` for tracking email/SMS delivery.
- `staff` and `staff_hours` for employee scheduling.
- `payments` for deposits and online payments.
- `subscriptions` for paid plans.
- `audit_logs` for detailed activity history.

### 9.8 Entity relationships

- One user owns one or more businesses (the initial product policy may limit this to one).
- One business has many services.
- One business has weekly business-hours records.
- One business has many customer records.
- One business has many appointments.
- One customer can have many appointments at the same business.
- One service can be referenced by many appointments.

Every business-owned record must be scoped by `business_id`, directly or through a verified relationship.

---

## 10. Functional requirements and acceptance criteria

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Business registration | A business owner can create an account with valid details |
| FR-02 | Authentication | A registered owner can securely log in and log out |
| FR-03 | Business setup | An owner can create and edit their business profile |
| FR-04 | Service management | An owner can create, edit, and deactivate services |
| FR-05 | Working hours | An owner can configure opening hours and closed days |
| FR-06 | Booking page | Each published business has a unique public booking URL |
| FR-07 | Service display | Customers see only active services belonging to that business |
| FR-08 | Availability | Customers see only valid available slots |
| FR-09 | Guest booking | Customers can book without creating an account |
| FR-10 | Confirmation | Customers see confirmation details after a successful booking |
| FR-11 | Appointment management | Owners can view, cancel, and complete appointments |
| FR-12 | Booking protection | The system prevents overlapping active bookings |
| FR-13 | Tenant isolation | Businesses cannot access another business's private records |
| FR-14 | Mobile responsiveness | Public booking pages and dashboard work on common mobile screen sizes |

### 10.1 Definition of done

A feature is not complete merely because its screen exists. It must:

- Work end-to-end.
- Validate input on the server.
- Handle loading, empty, success, and error states.
- Enforce authentication and authorization where required.
- Work on mobile and desktop.
- Be tested for relevant edge cases.
- Avoid exposing another business's or customer's private data.

---

## 11. Marketing website requirements

### 11.1 Homepage structure

Recommended sections:

1. **Navigation:** Logo, Features, How it works, Pricing, Login, Get started.
2. **Hero:** Clear product promise and primary CTA.
3. **Product preview:** Screenshot or visual preview of the dashboard/booking page.
4. **How it works:** Create account, set up services and hours, share booking link.
5. **Features:** Online booking, service management, availability, appointment management.
6. **Industries:** Salons, barber shops, consultants, beauty professionals.
7. **Pricing:** Simple initial offer or pilot pricing.
8. **FAQ:** Answer practical questions.
9. **Final CTA:** Encourage business registration.
10. **Footer:** Contact, privacy policy, terms, and relevant links.

### 11.2 Suggested homepage copy

**Headline:**  
Your business deserves a simpler way to manage appointments.

**Subheadline:**  
Create your online booking page, share it with customers, and manage all your appointments in one simple place.

**Primary CTA:**  
Create Your Booking Page

**Secondary CTA:**  
See How It Works

### 11.3 Marketing website content

The marketing site should communicate:

- What the product does.
- Who it is for.
- How a business gets started.
- How customers make bookings.
- What is included in the product.
- How to contact the product team.
- Pricing or pilot availability.

Do not publish unsupported claims, fabricated testimonials, or unconfirmed pricing.

### 11.4 Marketing and application integration

- Marketing CTA links to `/signup`.
- Login links to `/login`.
- Successful registration leads into onboarding.
- A logged-in user should be directed to the dashboard.
- Public booking pages use the same product domain.

---

## 12. Non-functional requirements

### 12.1 Security

- Use HTTPS in production.
- Use a trusted authentication provider.
- Never store plaintext passwords.
- Protect dashboard routes.
- Enforce authorization server-side.
- Enable and correctly configure PostgreSQL Row Level Security (RLS) if using Supabase.
- Ensure tenant isolation for all business-owned data.
- Validate and sanitize all user input.
- Rate-limit public booking endpoints to reduce abuse.
- Protect public confirmation lookups with unguessable tokens and minimal data exposure.
- Do not expose private customer records through public APIs.
- Keep secrets and service-role credentials on the server; never expose them in browser code.
- Use secure session and cookie practices provided by the chosen framework/provider.

### 12.2 Performance

- Public booking pages should load quickly on mobile networks.
- Index frequently queried business and appointment fields.
- Keep availability queries efficient.
- Avoid unnecessary frontend libraries and heavy assets.
- Paginate appointment lists if data volume requires it.

### 12.3 Usability and accessibility

- Use clear labels and straightforward language.
- Make the booking flow short.
- Ensure buttons and inputs are usable on touch screens.
- Provide visible validation and error messages.
- Support keyboard navigation and accessible form labels.
- Maintain sufficient color contrast.
- Provide loading, empty, error, and success states.

### 12.4 Reliability

- Prevent duplicate and overlapping bookings.
- Use transactional booking creation.
- Handle simultaneous booking attempts safely.
- Keep appointment status changes consistent.
- Handle closed days and dates in the past.
- Log server errors without logging sensitive customer details unnecessarily.

### 12.5 Responsive support

The application should work in modern versions of:

- Chrome.
- Safari.
- Firefox.
- Edge.

Prioritize mobile responsiveness because many customers will open booking links from messaging and social media apps.

---

## 13. Recommended technology stack

A simple, modern stack is recommended to minimize development time and infrastructure work.

| Layer | Recommended technology | Purpose |
|---|---|---|
| Web framework | Next.js | Marketing website, dashboard, booking pages, server logic |
| UI styling | Tailwind CSS | Responsive styling |
| Database | PostgreSQL | Relational application data |
| Backend platform | Supabase | Managed PostgreSQL and authentication |
| Authentication | Supabase Auth | Business owner registration and login |
| Hosting | Vercel | Web application deployment |
| Version control | GitHub | Source code and collaboration |

### 13.1 Why this stack

- One Next.js codebase can host the marketing website and application.
- Tailwind CSS supports rapid, consistent responsive UI development.
- Supabase reduces the work required to set up authentication and managed PostgreSQL.
- PostgreSQL supports relational data, transactions, indexes, and constraints needed for reliable scheduling.
- Vercel provides a straightforward deployment path for Next.js.

### 13.2 Suggested architecture

**Frontend — Next.js**
- Marketing pages.
- Authenticated business dashboard.
- Public business booking pages.
- Customer booking flow.

**Server-side application logic**
- Authentication checks.
- Business profile operations.
- Service management.
- Availability calculation.
- Booking validation and creation.
- Appointment management.

**Supabase**
- PostgreSQL database.
- Authentication.
- Row Level Security.
- Optional file storage for business logos, if included.

### 13.3 Architecture principles

- Keep booking creation on the server.
- Never trust client-submitted prices, durations, business IDs, or availability.
- Derive price and duration from the database.
- Enforce tenant authorization on every private operation.
- Use database constraints for critical invariants.
- Keep the codebase modular without creating unnecessary microservices.

---

## 14. Suggested implementation roadmap

A focused implementation can be planned over approximately six weeks. Actual duration depends on team size, experience, design readiness, and testing requirements.

### Phase 1 — Project foundation (Week 1)

- Create the Next.js project.
- Set up repository and environments.
- Configure Supabase.
- Create initial database schema and migrations.
- Configure authentication.
- Establish application layouts and routing.
- Set up environment variables and deployment preview.

**Deliverable:** Working project foundation and authentication.

### Phase 2 — Business onboarding (Week 2)

- Business registration and login.
- Business profile setup.
- Business category and timezone.
- Service creation, editing, and deactivation.
- Weekly working-hours configuration.
- Basic onboarding flow.

**Deliverable:** Business owner can configure the business and services.

### Phase 3 — Customer booking system (Week 3)

- Public business booking page.
- Service selection.
- Date selection.
- Availability calculation.
- Time-slot selection.
- Customer detail form.
- Server-side booking creation.
- Confirmation page.

**Deliverable:** A customer can complete a valid guest booking.

### Phase 4 — Appointment management (Week 4)

- Dashboard overview.
- Appointment list.
- Appointment details.
- Cancel appointment.
- Mark appointment completed.
- Appointment filtering.
- Booking conflict protection and concurrency tests.

**Deliverable:** Business owner can manage bookings.

### Phase 5 — Marketing website (Week 5)

- Homepage.
- Features page.
- How-it-works page.
- Pricing page.
- FAQ.
- Contact page.
- Privacy and terms pages.
- Link marketing CTAs to registration and login.

**Deliverable:** Public product website integrated with the application.

### Phase 6 — Testing and launch (Week 6)

- Test registration and authentication.
- Test business setup.
- Test service management.
- Test opening hours and closed days.
- Test customer booking.
- Test simultaneous booking attempts.
- Test cancellation and completion.
- Test tenant isolation and RLS.
- Test mobile responsiveness.
- Fix critical bugs.
- Deploy production application.
- Onboard pilot businesses.

**Deliverable:** MVP ready for controlled launch.

---

## 15. Testing plan

### 15.1 Authentication tests

- New business owner can register.
- Existing owner can log in.
- Invalid credentials are rejected.
- Logged-out users cannot access dashboard pages.
- Owner can log out.
- Password reset works if enabled.

### 15.2 Business setup tests

- Owner can create and update a business profile.
- Business slug is unique.
- Invalid timezone or required fields are rejected.
- Owner can add, edit, and deactivate services.
- Service duration and price validation works.
- Owner can set opening and closing hours.
- Closed days are respected.

### 15.3 Customer booking tests

- Public page loads for a valid published slug.
- Invalid or unpublished slug is handled clearly.
- Only active services are displayed.
- Customer can select a date and time.
- Past dates and closed days are unavailable.
- Customer details are validated.
- Booking is created with correct service, duration, and business.
- Confirmation page shows the correct appointment.

### 15.4 Scheduling and concurrency tests

- A booking within business hours succeeds.
- A booking outside opening hours fails.
- A booking that ends after closing time fails.
- A booking overlapping an existing confirmed appointment fails.
- A cancelled appointment no longer blocks a slot.
- A completed appointment does not block a past slot.
- Two simultaneous requests for the same time cannot both succeed.
- A slot that becomes unavailable after page load is rejected safely.

### 15.5 Authorization and security tests

- Business A cannot read Business B's appointments.
- Business A cannot edit Business B's services.
- A user cannot change a record by modifying an ID in a request.
- Public booking endpoints return only public business/service information.
- Customer details are not exposed in public business pages.
- Server credentials are not included in client bundles.

### 15.6 Responsive tests

- Test public booking flow on a narrow mobile screen.
- Test dashboard navigation on mobile.
- Test forms and date/time selection on touch devices.
- Test desktop layouts.

---

## 16. MVP features explicitly excluded

Do not implement these in the first release unless pilot feedback proves one is essential.

| Feature | MVP decision | Reason |
|---|---|---|
| Online payments | Excluded | Adds payment provider and reconciliation complexity |
| Mobile Money integration | Excluded | Can follow after booking validation |
| Multiple employees | Excluded | Requires staff and resource scheduling |
| Individual staff calendars | Excluded | More complex availability rules |
| Customer accounts | Excluded | Guest booking is simpler |
| Recurring appointments | Excluded | Not required for initial validation |
| Customer self-service rescheduling | Excluded | Adds secure change workflows |
| Customer self-service cancellation | Excluded initially | Can be added with secure cancellation links |
| SMS notifications | Excluded | Adds third-party cost and delivery handling |
| WhatsApp API integration | Excluded | Adds provider and template complexity |
| Coupons and discounts | Excluded | Not essential to core booking |
| Reviews and ratings | Excluded | Not needed to validate scheduling |
| Advanced analytics | Excluded | Basic appointment counts are sufficient |
| Native mobile apps | Excluded | Responsive web is enough |
| AI scheduling | Excluded | Unnecessary for the MVP |
| Subscription billing | Excluded initially | Validate demand before adding billing complexity |

---

## 17. Launch plan and success metrics

### 17.1 Pilot launch

Start with a small group of real businesses. For example:

- 3 salons.
- 3 barber shops.
- 2 consultants.
- 2 beauty professionals.

The exact pilot mix can change based on access to willing businesses.

Help pilot businesses set up their profiles, then observe whether they can:

- Add services.
- Set working hours.
- Publish their booking page.
- Share their booking link.
- Receive customer bookings.
- Manage appointments without assistance.

Collect feedback about confusing steps, missing information, booking errors, and the value of the product.

### 17.2 Success metrics

| Metric | Definition |
|---|---|
| Registered businesses | Number of business accounts created |
| Onboarding completion | Percentage of registered businesses that finish setup |
| Published booking pages | Number of businesses with live booking pages |
| Booking page visits | Visits to public booking pages |
| Total appointments | Number of successfully created bookings |
| Booking conversion | Completed bookings divided by eligible booking-page visits |
| Active businesses | Businesses that receive or manage bookings during a defined period |
| Repeat bookings | Customers who book again with the same business |

Define analytics events consistently and avoid collecting unnecessary personal information.

### 17.3 Initial validation questions

- Can business owners set up the product without help?
- Do customers understand how to book?
- Do customers complete bookings on mobile?
- Does the availability logic match the business's real schedule?
- Do business owners check and manage appointments in the dashboard?
- Which step causes the most confusion?
- Which requested feature is genuinely blocking adoption?

---

## 18. Future product roadmap

Only add these features after the core booking experience is validated.

| Version | Potential features |
|---|---|
| MVP 1.0 | Business profiles, services, weekly hours, public booking pages, guest booking, appointment management |
| 1.1 | Email booking confirmations and reminders |
| 1.2 | Secure customer cancellation links and simple booking changes |
| 1.3 | Business closure dates and blocked time exceptions |
| 1.4 | Multiple employees and staff-specific calendars |
| 1.5 | Deposits, online payments, and Mobile Money |
| 1.6 | Subscription plans and billing |
| 1.7 | Basic business analytics and customer history |
| 1.8 | WhatsApp notifications and other integrations |

This roadmap is directional, not a commitment to build every feature.

---

## 19. Uganda and regional considerations

If the initial launch is in Uganda:

- Use `Africa/Kampala` as the default timezone.
- Keep timezone configurable per business.
- Support international phone number formats; do not hard-code only one country's phone format.
- Support UGX as an available currency.
- Store currency codes explicitly rather than assuming all prices use the same currency.
- Keep the data model ready for future Mobile Money integration, but do not implement payment processing in the MVP.
- Ensure the booking experience works on mobile networks and lower-end smartphones.
- Avoid assuming that all customers use email; phone number is important contact information.
- Consider local privacy and data protection obligations when deciding what customer information to collect and how long to retain it.

---

## 20. Product decisions to confirm

The following are recommended defaults. Confirm them before implementation if they materially affect the design.

| Decision | Recommended MVP default |
|---|---|
| Business accounts | One business per owner initially; schema can support more |
| Calendar model | One shared calendar/resource per business |
| Customer accounts | Not required; guest bookings |
| Booking confirmation | Automatic confirmation |
| Payments | No online payments |
| Booking duration | Taken from selected service |
| Slot interval | Use one consistent default, such as 15 or 30 minutes |
| Booking horizon | Use a simple fixed window, such as 30 days |
| Business hours | One opening interval per day |
| Appointment statuses | Confirmed, cancelled, completed |
| Customer cancellation | Business owner handles it in MVP |
| Notifications | Confirmation page first; email can be added if required |
| Public booking URL | `/book/:slug` |
| Initial timezone | `Africa/Kampala` default, configurable |
| Currency | Business-level currency, with UGX available |

---

## 21. Development deliverables

The project should produce the following deliverables:

| Deliverable | Expected output |
|---|---|
| Product specification | Approved PRD |
| UI/UX design | Marketing, dashboard, and customer booking screens |
| Database design | PostgreSQL schema, relationships, constraints, and migrations |
| Authentication | Business owner registration, login, and session handling |
| Backend | Business, service, availability, booking, and appointment operations |
| Frontend | Marketing website, dashboard, and public booking experience |
| Testing | Functional, scheduling, security, and responsive tests |
| Deployment | Production application and environment configuration |
| Pilot launch | Initial businesses onboarded and feedback collected |

---

## 22. Final MVP definition and release checklist

### The product we are building

A simple appointment booking SaaS platform for small service businesses.

It consists of:

**1. Marketing website**
- Explains the product.
- Shows how it works.
- Presents features and pricing or pilot information.
- Provides registration and login.

**2. Business dashboard**
- Business registration and authentication.
- Business profile setup.
- Service management.
- Weekly working hours.
- Booking-page publication and link sharing.
- Appointment list and details.
- Appointment cancellation and completion.

**3. Public customer booking system**
- Public business profile.
- Active service selection.
- Date and time selection.
- Live availability calculation.
- Guest customer details.
- Safe booking creation.
- Booking confirmation.

### Release checklist

- [ ] Business owner can register and log in.
- [ ] Business owner can create and edit a business profile.
- [ ] Business owner can add, edit, and deactivate services.
- [ ] Business owner can set weekly opening hours.
- [ ] Business owner can publish a unique booking page.
- [ ] Business owner can copy and share the booking link.
- [ ] Customer can open the public booking page.
- [ ] Customer can select an active service.
- [ ] Customer can choose an available date and time.
- [ ] Customer can submit contact details without creating an account.
- [ ] System validates availability on the server.
- [ ] System prevents overlapping active appointments.
- [ ] Customer sees a booking confirmation.
- [ ] Business owner can see the appointment in the dashboard.
- [ ] Business owner can cancel an appointment.
- [ ] Business owner can mark an appointment completed.
- [ ] Tenant isolation and database policies are tested.
- [ ] Application is responsive on mobile and desktop.
- [ ] Marketing website is connected to registration and login.
- [ ] Production deployment and basic error monitoring are configured.

### Guiding principle

Keep the first release focused on one promise:

**A business can publish a booking page, a customer can book an available appointment, and the business can manage that appointment.**

Anything that does not help complete that journey should be postponed until the MVP has been tested with real businesses.
