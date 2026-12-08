import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { SectionHeading } from "@/components/marketing/section-heading";
import { contactEmail } from "@/lib/env";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Common questions about booking pages, services, opening hours, guest bookings and managing appointments in Bookora.",
};

const faqs = [
  {
    question: "What is Bookora?",
    answer:
      "Bookora is a simple appointment booking platform for small service businesses. It gives you a public booking page, a private dashboard for your business details, services, opening hours and appointments, and a guest booking flow for your customers.",
  },
  {
    question: "Who is it for?",
    answer:
      "Salons, barber shops, consultants, beauty professionals and similar independent service businesses. The first release assumes one shared calendar and one bookable resource per business.",
  },
  {
    question: "Do customers need an account?",
    answer:
      "No. Customers book as guests. They choose a service and time, then leave their name, phone number and email. You can see those details in your dashboard.",
  },
  {
    question: "How are available times calculated?",
    answer:
      "Bookora combines your weekly opening hours, the selected service duration and your existing confirmed appointments. It generates start times at a consistent interval and removes anything that would overlap, fall outside opening hours or sit too close to the current time.",
  },
  {
    question: "What prevents two people booking the same slot?",
    answer:
      "Availability on the page is only informational. When a booking is submitted, the server checks the slot again inside a database transaction, and a database constraint rejects overlapping confirmed appointments for the same business. If the slot went while the customer was deciding, they see a clear message and can choose another time.",
  },
  {
    question: "Can I close a day or take a holiday?",
    answer:
      "You can mark whole weekdays as closed in your weekly hours. One-off closure dates and blocked time ranges are planned for a later release, once the core booking journey has been tested with real businesses.",
  },
  {
    question: "What happens when I cancel an appointment?",
    answer:
      "Cancelling frees the time immediately, so it can be booked again. The appointment stays in your history with a cancelled status.",
  },
  {
    question: "Can I deactivate a service?",
    answer:
      "Yes. Deactivating hides it from the public page and blocks new bookings. Existing appointments are untouched and keep a snapshot of the service name, duration and price from when they were booked.",
  },
  {
    question: "What timezone are bookings in?",
    answer:
      "Each business has an IANA timezone, defaulting to Africa/Kampala. Opening hours are interpreted in that timezone, appointment times are stored in UTC, and times are displayed in the business timezone.",
  },
  {
    question: "Does Bookora take payments?",
    answer:
      "Not in the first release. Online payments, deposits and Mobile Money are on the roadmap after the booking experience is validated. Do not share payment details through the booking note.",
  },
  {
    question: "Is there a mobile app?",
    answer:
      "No. Both the dashboard and the public booking page are responsive web experiences that work in modern mobile browsers. That keeps the product reachable from a link in WhatsApp or Instagram without an install.",
  },
  {
    question: "How do I get help?",
    answer: `Email ${contactEmail} and tell us what you were trying to do. During the pilot we also work directly with businesses on setup.`,
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-brand-soft/60 to-canvas">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              FAQ
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Questions worth asking before you switch.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Straight answers about how Bookora works and what the first
              release deliberately leaves out.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <FaqList items={faqs} />

        <div className="mt-10 rounded-2xl border border-line bg-surface p-6 text-center">
          <SectionHeading
            title="Still unsure?"
            description="Tell us how you currently manage appointments and we will tell you honestly whether Bookora fits."
            align="center"
          />
          <div className="mt-4">
            <Link
              href="/contact"
              className="text-sm font-medium text-brand hover:underline"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try the setup for yourself."
        description="Create your account and see how far you get without help. That is the real test."
      />
    </>
  );
}
