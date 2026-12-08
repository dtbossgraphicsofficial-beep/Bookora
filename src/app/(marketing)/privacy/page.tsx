import type { Metadata } from "next";
import Link from "next/link";

import { contactEmail } from "@/lib/env";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Bookora collects, uses and protects business and customer information.",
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

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 px-5 py-16 sm:px-8 sm:py-20">
      <header className="space-y-3 border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Legal
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Privacy policy
        </h1>
        <p className="text-sm text-ink-soft">Last updated: 8 December 2026</p>
      </header>

      <p className="text-sm leading-relaxed text-ink-soft">
        This policy explains what information Bookora collects when a business
        uses the platform and when a customer books an appointment through a
        business&apos;s booking page. It applies to the Bookora website, the
        business dashboard and the public booking experience.
      </p>

      <Section title="Who is responsible for your information">
        <p>
          Bookora operates the platform. A business that creates an account is
          responsible for the business profile it publishes and for the
          appointments it manages. Customer details entered during a booking are
          shared with that business so it can provide the service.
        </p>
      </Section>

      <Section title="Information we collect">
        <p>From business owners:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Name, email address and authentication details.</li>
          <li>
            Business profile information such as name, public link, category,
            description, phone number, email, address, timezone and currency.
          </li>
          <li>Services, prices, durations and weekly opening hours.</li>
          <li>Appointment records and the customer details attached to them.</li>
        </ul>
        <p>From customers making a booking:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Name, phone number and email address.</li>
          <li>An optional note provided with the booking.</li>
          <li>The service, date and time booked.</li>
        </ul>
        <p>
          We also receive limited technical information such as IP address and
          request metadata in server logs, which is used to operate and secure
          the service and to limit abusive requests.
        </p>
      </Section>

      <Section title="How we use information">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>To create and authenticate business accounts.</li>
          <li>To publish a business&apos;s booking page and display its services.</li>
          <li>To calculate available times and prevent overlapping bookings.</li>
          <li>To show appointments and customer details to the right business.</li>
          <li>To send account emails such as confirmation and password reset.</li>
          <li>To diagnose errors, secure the platform and improve the product.</li>
        </ul>
        <p>
          We do not sell personal information, and we do not use customer
          booking details for advertising.
        </p>
      </Section>

      <Section title="Service providers">
        <p>
          We rely on infrastructure providers to run Bookora, including a
          managed PostgreSQL database and authentication provider, and a hosting
          provider. These providers process data on our behalf under their own
          terms and security commitments. We only give them the access needed to
          provide the service.
        </p>
      </Section>

      <Section title="Retention">
        <p>
          Business account and appointment records are kept while the account
          is active and for a reasonable period afterwards where needed for
          record-keeping, dispute resolution or legal obligations. You can ask
          us about deleting a business account and its associated records.
        </p>
      </Section>

      <Section title="Security">
        <p>
          Access to dashboard data requires authentication, and database-level
          row security limits each business to its own records. Public
          confirmation pages use opaque tokens rather than guessable
          identifiers. No system is perfectly secure, so please use a strong,
          unique password for your account.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          You can update your business profile and services from the dashboard.
          To request access, correction or deletion of personal information,
          contact us at{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="font-medium text-brand hover:underline"
          >
            {contactEmail}
          </a>
          . We may need to verify your identity before acting on a request.
        </p>
      </Section>

      <Section title="Children">
        <p>
          Bookora is intended for businesses and their customers. It is not
          directed at children, and we do not knowingly collect information from
          children.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          We may update this policy as the product evolves. Material changes
          will be reflected on this page with a new date. Continuing to use
          Bookora after a change means you accept the updated policy.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about privacy can be sent to{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="font-medium text-brand hover:underline"
          >
            {contactEmail}
          </a>
          . See also our{" "}
          <Link href="/terms" className="font-medium text-brand hover:underline">
            terms of service
          </Link>
          .
        </p>
      </Section>
    </article>
  );
}
