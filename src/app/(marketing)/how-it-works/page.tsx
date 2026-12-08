import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/marketing/cta-band";
import { SectionHeading } from "@/components/marketing/section-heading";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How a business sets up Bookora, and how a customer books an appointment from a shared link.",
};

const ownerSteps = [
  {
    title: "Create your account",
    body: "Register with your name, email and password. If email confirmation is enabled, confirm your address before continuing.",
  },
  {
    title: "Describe your business",
    body: "Add your business name, public link, category, description, contact details, address and timezone. This is what customers see.",
  },
  {
    title: "Add your services",
    body: "Give each service a name, optional description, duration and price. You can edit or deactivate services at any time.",
  },
  {
    title: "Set your opening hours",
    body: "Choose the days you work and the opening and closing times for each. Days marked closed are never offered to customers.",
  },
  {
    title: "Publish and share",
    body: "Publish the page, copy your unique link, and paste it wherever your customers already are.",
  },
  {
    title: "Manage the bookings",
    body: "Bookings arrive confirmed. Check upcoming appointments, open the details, then cancel or mark completed when the visit is done.",
  },
];

const customerSteps = [
  {
    title: "Open the link",
    body: "The customer lands on your public page and sees your business details and active services.",
  },
  {
    title: "Choose a service",
    body: "Each service shows its duration and price, so there are no surprises later.",
  },
  {
    title: "Pick a day and time",
    body: "Only dates within the booking window and times that fit your hours and existing bookings are shown.",
  },
  {
    title: "Leave contact details",
    body: "Name, phone number and email — no account, no password. An optional note can be added.",
  },
  {
    title: "Confirm",
    body: "Bookora checks the slot one more time on the server. If it is still free, the booking is created and the customer sees a confirmation.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-hero border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              How it works
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Two journeys. One shared booking link.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Setting up takes a handful of short steps. Booking takes less than
              a minute for the customer.
            </p>
            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <Link href="/signup" className={buttonStyles({ size: "lg" })}>
                Start setting up
              </Link>
              <Link
                href="/features"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                See the features
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="For the business"
          title="From account to shareable page"
          description="The dashboard is built around the setup steps, with a checklist that shows what is left before publishing."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ownerSteps.map((step, index) => (
            <div
              key={step.title}
              className="flex gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-lift sm:p-6"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-sm font-semibold text-brand-dark">
                {index + 1}
              </span>
              <div className="space-y-1.5">
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
          <h3 className="font-display text-xl font-semibold">
            Before you publish
          </h3>
          <p className="mt-1.5 text-sm text-ink-soft">
            Bookora keeps the checklist visible until these are done:
          </p>
          <ul className="mt-4 grid gap-2.5 text-sm text-ink-soft sm:grid-cols-2">
            {[
              "Business profile filled in",
              "At least one active service",
              "At least one open day",
              "Page marked as published",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="For the customer"
            title="From link to confirmed appointment"
            description="No account. No back-and-forth. The customer sees only real, bookable times."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
            {customerSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-line bg-surface p-5 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-display text-2xl font-semibold text-ink-soft/80">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CtaBand
          title="Your page can be live today."
          description="Create an account, add one service and your hours, then publish."
        />
      </div>
    </>
  );
}
