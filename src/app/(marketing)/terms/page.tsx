import type { Metadata } from "next";
import Link from "next/link";

import { contactEmail } from "@/lib/env";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply when a business uses Bookora to publish a booking page and manage appointments.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 px-5 py-16 sm:px-8 sm:py-20">
      <header className="space-y-3 border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Legal
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Terms of service
        </h1>
        <p className="text-sm text-ink-soft">Last updated: 8 December 2026</p>
      </header>

      <p className="text-sm leading-relaxed text-ink-soft">
        These terms apply when you create a Bookora account or use the platform
        to publish a booking page and manage appointments. By using Bookora, you
        agree to them.
      </p>

      <Section title="The service">
        <p>
          Bookora provides a public booking page, a business dashboard and a
          guest booking flow. The first release is focused on appointment
          scheduling. It does not process payments, provide staff scheduling, or
          send SMS or WhatsApp notifications.
        </p>
        <p>
          We may change, improve or withdraw parts of the service as the product
          develops. We will try to give reasonable notice of changes that
          materially affect how you use it.
        </p>
      </Section>

      <Section title="Your account">
        <p>
          You must provide accurate account information, keep your password
          secure, and tell us promptly if you believe your account has been
          accessed without permission. You are responsible for activity carried
          out through your account.
        </p>
        <p>
          You must be authorised to act for the business you register. One
          business per account is the initial policy.
        </p>
      </Section>

      <Section title="Your content and data">
        <p>
          You keep ownership of the business information, service descriptions
          and images you add. You give us permission to store, display and
          process that information to operate the booking page and dashboard.
        </p>
        <p>
          You are responsible for ensuring your business profile, prices,
          durations and availability are accurate, and for having a lawful basis
          to collect customer contact details for your bookings.
        </p>
      </Section>

      <Section title="Bookings and customers">
        <p>
          Bookora provides the scheduling tools; it is not a party to the
          appointment between you and your customer. You are responsible for
          delivering the service, communicating changes, and handling
          cancellations or disputes with your customer.
        </p>
        <p>
          A booking is automatically confirmed when it is created. You can
          cancel or mark an appointment completed from the dashboard. Customers
          cannot cancel or reschedule themselves in the first release.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Use Bookora for unlawful, misleading or harmful activity.</li>
          <li>Publish content you do not have the right to use.</li>
          <li>Attempt to access another business&apos;s records or bypass security.</li>
          <li>Probe, overload or disrupt the platform or its booking endpoints.</li>
          <li>Use automated tools to create fake bookings or scrape customer data.</li>
        </ul>
        <p>
          We may suspend an account that puts the platform, other businesses or
          customers at risk.
        </p>
      </Section>

      <Section title="Availability and support">
        <p>
          Bookora is an early-stage product provided on an as-is basis. We aim
          for reliable service but do not promise uninterrupted availability or
          a specific uptime during the pilot. Keep your own record of critical
          appointments where losing access would cause harm.
        </p>
      </Section>

      <Section title="Fees">
        <p>
          There is no public price list during the pilot. Any pilot terms and
          fees are agreed individually in writing before they apply. Bookora
          does not collect or process customer payments in the first release.
        </p>
      </Section>

      <Section title="Liability">
        <p>
          To the extent permitted by law, Bookora is not liable for indirect or
          consequential loss, loss of profit, or loss arising from missed,
          duplicated or miscommunicated appointments. Nothing in these terms
          limits liability that cannot lawfully be limited.
        </p>
      </Section>

      <Section title="Ending the agreement">
        <p>
          You can stop using Bookora at any time. We may suspend or end access
          if these terms are breached or if continuing would create a security
          or legal risk. Where practical, we will allow you to export or retrieve
          business records before an account is closed.
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of Uganda, without regard to
          conflict-of-law rules. Any dispute will be handled by the courts of
          Uganda unless applicable law requires otherwise.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="font-medium text-brand hover:underline"
          >
            {contactEmail}
          </a>
          . See also our{" "}
          <Link href="/privacy" className="font-medium text-brand hover:underline">
            privacy policy
          </Link>
          .
        </p>
      </Section>
    </article>
  );
}
