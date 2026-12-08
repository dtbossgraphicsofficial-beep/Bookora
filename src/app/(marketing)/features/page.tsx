import {
  CalendarCheck,
  Check,
  Clock3,
  Globe2,
  Link2,
  Scissors,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/marketing/cta-band";
import { SectionHeading } from "@/components/marketing/section-heading";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Booking pages, service management, weekly hours, guest bookings and appointment management — the focused feature set in Bookora's first release.",
};

const featureGroups = [
  {
    icon: Globe2,
    title: "Public booking page",
    body: "Every business gets a page at a unique address, for example /book/your-business. It shows your description, location, contact details and active services.",
    points: [
      "Published and unpublished states",
      "Only active services are shown",
      "Works on narrow mobile screens",
      "No dashboard or customer data exposed",
    ],
  },
  {
    icon: Scissors,
    title: "Service management",
    body: "Create services with a name, description, duration and price. Edit them whenever things change, or temporarily hide one without deleting its history.",
    points: [
      "Duration drives the appointment end time",
      "Prices stored with an explicit currency",
      "Deactivate instead of deleting",
      "Historical bookings keep a snapshot",
    ],
  },
  {
    icon: Clock3,
    title: "Weekly opening hours",
    body: "Set the days you work and the hours you keep. Days marked closed never show bookable times.",
    points: [
      "One opening interval per day",
      "Mark individual weekdays closed",
      "Opening hours interpreted in your timezone",
      "Closing time must be after opening time",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Availability and bookings",
    body: "Bookora generates candidate times from your hours and service duration, removes times that overlap confirmed bookings, and rechecks on submit.",
    points: [
      "Configurable slot interval (15 minutes by default)",
      "30-day booking horizon",
      "Minimum notice before a booking",
      "Transactional creation prevents double bookings",
    ],
  },
  {
    icon: Smartphone,
    title: "Guest checkout",
    body: "Customers book without an account. They choose a service, a date and a time, then leave their name, phone number and email.",
    points: [
      "Server-side validation on every field",
      "Clear error when a slot is taken",
      "Confirmation page with an opaque token",
      "Customer records scoped to your business",
    ],
  },
  {
    icon: Link2,
    title: "Appointment management",
    body: "See upcoming and past appointments, open the full details, cancel with a confirmation step, or mark a visit as completed.",
    points: [
      "Upcoming, past and cancelled views",
      "Customer contact details in one place",
      "Cancellations free the slot immediately",
      "Completed visits stay in history",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Privacy and isolation",
    body: "Dashboard data is protected by authentication and database-level row security. Booking creation happens on the server and never trusts the browser.",
    points: [
      "Row Level Security on every business table",
      "Server-side tenant checks",
      "Service role key never reaches the browser",
      "Public confirmation requires an unguessable token",
    ],
  },
];

const notIncluded = [
  "Online payments or deposits",
  "Mobile Money",
  "Multiple employees or staff calendars",
  "Customer accounts or self-service rescheduling",
  "SMS or WhatsApp notifications",
  "Recurring appointments",
  "Coupons, reviews and advanced analytics",
];

export default function FeaturesPage() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-brand-soft/60 to-canvas">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Features
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              A focused set of tools for one clear promise.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Publish a booking page, let a customer book an available
              appointment, and manage that appointment. Everything here exists
              to make that journey reliable.
            </p>
            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <Link href="/signup" className={buttonStyles({ size: "lg" })}>
                Create your booking page
              </Link>
              <Link
                href="/how-it-works"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-5 py-16 sm:px-8 sm:py-20">
        {featureGroups.map((feature, index) => (
          <div
            key={feature.title}
            className="grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <feature.icon className="size-5" aria-hidden />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  0{index + 1}
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {feature.title}
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft">
                {feature.body}
              </p>
            </div>

            <ul className="grid content-start gap-2.5 rounded-xl bg-canvas p-5 text-sm text-ink-soft">
              {feature.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="bg-surface/60">
        <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Deliberately out of scope"
            title="What the first release does not do"
            description="Keeping these out is a product decision, not an oversight. They are only worth building once the core booking journey is proven with real businesses."
          />
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {notIncluded.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-soft"
              >
                <X className="mt-0.5 size-4 shrink-0 text-ink-soft/70" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20">
        <CtaBand
          title="See the focused version first."
          description="Create an account, add a service and opening hours, then publish your page."
          secondaryHref="/pricing"
          secondaryLabel="Pilot details"
        />
      </div>
    </>
  );
}
