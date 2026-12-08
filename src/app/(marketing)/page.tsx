import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Link2,
  Scissors,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BookingPreview } from "@/components/marketing/booking-preview";
import { CtaBand } from "@/components/marketing/cta-band";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { FaqList } from "@/components/marketing/faq-list";
import { SectionHeading } from "@/components/marketing/section-heading";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Bookora — appointment booking for small businesses",
  description:
    "Create your booking page, share your link, and let customers book appointments online. Manage services, availability and bookings in one simple place.",
};

const industries = [
  "Salons",
  "Barber shops",
  "Consultants",
  "Beauty professionals",
  "Independent therapists",
];

const steps = [
  {
    title: "Create your account",
    body: "Sign up, then add your business name, contact details and timezone.",
    icon: ShieldCheck,
  },
  {
    title: "Set up services and hours",
    body: "Add what you offer with prices and durations, then set your weekly opening hours.",
    icon: Clock3,
  },
  {
    title: "Share your booking link",
    body: "Publish your page and paste the link into WhatsApp, Instagram or anywhere else.",
    icon: Link2,
  },
];

const features = [
  {
    title: "A booking page that feels like you",
    body: "Your name, description, location and active services on a clean, mobile-friendly page.",
    icon: CalendarDays,
  },
  {
    title: "Services with real durations",
    body: "Every service carries its own duration and price, so slots are built around what you actually offer.",
    icon: Scissors,
  },
  {
    title: "Availability you control",
    body: "Set opening and closing times for each day, close days you don't work, and let Bookora handle the rest.",
    icon: Clock3,
  },
  {
    title: "Guest bookings, no accounts",
    body: "Customers book with their name, phone and email. Nothing to sign up for, nothing to remember.",
    icon: Smartphone,
  },
  {
    title: "One list for every appointment",
    body: "See upcoming and past bookings, open the details, then cancel or mark completed in a click.",
    icon: Check,
  },
  {
    title: "Private where it matters",
    body: "Only you can see your dashboard and customer records. Unpublished pages stay hidden.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "Do customers need an account to book?",
    answer:
      "No. Customers choose a service and an available time, then leave their name, phone number and email. You manage the booking from your dashboard.",
  },
  {
    question: "How does Bookora know which times are available?",
    answer:
      "Available times are generated from your weekly opening hours, the duration of the selected service, and appointments that are already confirmed. Availability is checked again when the customer submits, so two people cannot book the same slot.",
  },
  {
    question: "Can I block a day or take a break?",
    answer:
      "In the first release you can mark whole weekdays as closed. One-off closure dates and blocked time ranges are planned for a follow-up release.",
  },
  {
    question: "Do customers pay online?",
    answer:
      "Not yet. Bookora handles the booking itself. Online deposits and Mobile Money are planned for after the core booking experience has been validated.",
  },
];

const sectionPad = "mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,#e9f3f0_0%,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(to_right,#dfe5e2_1px,transparent_1px),linear-gradient(to_bottom,#dfe5e2_1px,transparent_1px)] [background-size:60px_60px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black,transparent)]"
        />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div className="space-y-7">
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-ink-soft shadow-card backdrop-blur">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-40" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              Online booking, minus the back-and-forth
            </p>

            <div className="space-y-5">
              <h1 className="animate-fade-up text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-balance anim-delay-1 sm:text-5xl lg:text-[3.5rem]">
                Your business deserves a simpler way to manage appointments.
              </h1>
              <p className="max-w-xl animate-fade-up text-base leading-relaxed text-ink-soft anim-delay-2 sm:text-lg">
                Create your online booking page, share it with customers, and
                manage all your appointments in one simple place.
              </p>
            </div>

            <div className="flex animate-fade-up flex-col gap-3 anim-delay-3 sm:flex-row">
              <Link href="/signup" className={buttonStyles({ size: "lg" })}>
                Create your booking page
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/how-it-works"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                See how it works
              </Link>
            </div>

            <ul className="flex animate-fade-up flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-ink-soft anim-delay-4">
              {["Guest bookings", "Mobile-first", "No customer accounts"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <span className="flex size-4 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="size-2.5" aria-hidden />
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md animate-fade-up anim-delay-2 lg:max-w-none">
            <BookingPreview />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/70">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-3 px-5 py-6 sm:px-8">
          <p className="mr-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Built for
          </p>
          {industries.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-ink-soft"
            >
              {industry}
            </span>
          ))}
        </div>
      </section>

      <section className={sectionPad}>
        <div className="reveal">
          <SectionHeading
            eyebrow="How it works"
            title="Set up once. Take bookings from then on."
            description="Three short steps between you and a shareable booking page."
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card
              key={step.title}
              className="reveal group p-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-105">
                  <step.icon className="size-5" aria-hidden />
                </span>
                <span className="text-3xl font-semibold tracking-tight text-ink-soft/80">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/how-it-works"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
          >
            Walk through the full journey
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="reveal">
            <SectionHeading
              eyebrow="Features"
              title="Everything the booking journey needs — nothing it doesn't."
              description="Bookora is deliberately focused. The first release does the core job well instead of adding tools you have to learn."
            />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="reveal group p-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-105">
                  <feature.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {feature.body}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="reveal space-y-6">
            <SectionHeading
              eyebrow="Your dashboard"
              title="Know what's coming. Keep the day moving."
              description="A calm overview instead of a wall of charts: today's bookings, what's next, and the link you share with customers."
            />
            <ul className="space-y-3 text-sm text-ink-soft">
              {[
                "Counts for upcoming, today and completed appointments",
                "A short list of the next appointments with customer and service",
                "A visible booking link with a one-click copy action",
                "A setup checklist so you know what is left before publishing",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/features"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
            >
              Explore all features
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>

          <DashboardPreview />
        </div>
      </section>

      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Card className="reveal grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                Pilot programme
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-balance">
                We&apos;re onboarding a small group of pilot businesses.
              </h2>
              <p className="text-sm leading-relaxed text-ink-soft">
                Bookora is in an early pilot. There is no public price list yet:
                pilot terms are agreed individually while we validate the core
                booking experience with real businesses.
              </p>
              <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                <Link href="/pricing" className={buttonStyles()}>
                  See pilot details
                </Link>
                <Link
                  href="/contact"
                  className={buttonStyles({ variant: "secondary" })}
                >
                  Ask a question
                </Link>
              </div>
            </div>

            <ul className="grid gap-2.5 rounded-2xl border border-line bg-canvas p-5 text-sm text-ink-soft">
              {[
                "Public booking page with a unique link",
                "Unlimited active services",
                "Weekly opening hours",
                "Guest bookings with server-side validation",
                "Appointment list, cancellation and completion",
                "Direct setup help during the pilot",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="reveal">
          <SectionHeading
            eyebrow="FAQ"
            title="Practical questions, answered."
            align="center"
          />
        </div>
        <div className="reveal mt-8">
          <FaqList items={faqs} />
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/faq"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
          >
            Read all questions
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
