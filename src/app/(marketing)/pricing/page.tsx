import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { SectionHeading } from "@/components/marketing/section-heading";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Bookora is in an early pilot. Pilot terms are agreed individually while the core booking experience is validated.",
};

const included = [
  "A public booking page with a unique link",
  "Unlimited services with prices and durations",
  "Weekly opening hours and closed days",
  "Guest bookings with server-side validation",
  "Appointment list, details, cancellation and completion",
  "Setup help during the pilot",
];

const faqs = [
  {
    question: "How much does Bookora cost?",
    answer:
      "There is no public price list during the pilot. Pricing is agreed individually with each pilot business so we can keep the product honest about what it actually delivers.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "The pilot itself is how we validate the product. If you are a good fit for the pilot, we will explain the terms before you commit to anything.",
  },
  {
    question: "Do I need a card to create an account?",
    answer:
      "No card details are collected when you create an account. Bookora does not process payments in the first release.",
  },
  {
    question: "What happens after the pilot?",
    answer:
      "Pilot feedback shapes the next release. Pricing and plans will be published once they are confirmed, rather than guessed at now.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-brand-soft/60 to-canvas">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Pricing
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Pilot pricing, agreed openly.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Bookora is in an early pilot with a small group of service
              businesses. We are not publishing a price list before we have
              earned the right to charge for one.
            </p>
            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <Link href="/signup" className={buttonStyles({ size: "lg" })}>
                Apply to join the pilot
              </Link>
              <Link
                href="/contact"
                className={buttonStyles({ variant: "secondary", size: "lg" })}
              >
                Talk to us first
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-[2rem] bg-brand-dark p-8 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
              Pilot programme
            </p>
            <p className="mt-4 font-display text-5xl font-semibold tracking-tight">
              By agreement
            </p>
            <p className="mt-2 text-sm text-white/70">
              Short, honest terms for a small group of businesses.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-white/85">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/signup"
              className={buttonStyles({
                variant: "secondary",
                className: "mt-9 w-full border-transparent bg-white text-ink hover:bg-white/90",
              })}
            >
              Create an account
            </Link>
          </div>

          <div className="space-y-6 rounded-[2rem] border border-line bg-surface p-8 sm:p-10">
            <SectionHeading
              eyebrow="What you get"
              title="A complete booking journey"
              description="The pilot includes the full first release, not a stripped-down preview."
            />
            <div className="space-y-4 text-sm leading-relaxed text-ink-soft">
              <p>
                You will be able to publish a real page, receive real bookings
                from your customers, and manage those bookings without help
                from us.
              </p>
              <p>
                In return, we ask pilot businesses to tell us where the product
                is confusing, what is missing for their day-to-day work, and
                which step of the booking journey causes the most friction.
              </p>
              <p>
                If Bookora is not a fit, say so. We would rather learn that
                early than keep a business on a product that does not help.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Pricing questions"
            title="The honest answers"
            align="center"
          />
          <div className="mt-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <div className="pt-20">
        <CtaBand
          title="Want to be one of the first?"
          description="Create your account and set up your page. We will be in touch about the pilot."
          secondaryHref="/contact"
          secondaryLabel="Ask a question"
        />
      </div>
    </>
  );
}
