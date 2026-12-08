import { Clock3, Mail, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

import { SectionHeading } from "@/components/marketing/section-heading";
import { contactEmail } from "@/lib/env";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Bookora team about the pilot, setup, or whether the product fits your business.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Contact
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Tell us how you manage bookings today.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              We are working closely with a small group of businesses. Ask about
              the pilot, setup, or whether Bookora fits the way you work.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="space-y-8">
            <SectionHeading
              title="Ways to reach us"
              description="No contact form database, no ticket queue. A real email address."
            />

            <div className="space-y-4">
              <a
                href={`mailto:${contactEmail}`}
                className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lift"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Mail className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-sm text-ink-soft">{contactEmail}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <MessageSquare className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">What to include</p>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Your business type, how customers book with you now, and the
                    part of the process that takes the most time.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Clock3 className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">Pilot enquiries</p>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Mention that you are interested in the pilot so we can
                    prioritise setup help.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Send us a message
            </h2>
            <p className="mt-1.5 text-sm text-ink-soft">
              We&apos;ll get back to you at the email address you provide.
            </p>
            <div className="mt-6">
              <ContactForm email={contactEmail} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
