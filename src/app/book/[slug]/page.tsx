import { CalendarCheck, Clock3, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Logo } from "@/components/brand/logo";
import { SetupNotice } from "@/components/setup-notice";
import { getPublicBookingPage } from "@/lib/bookings";
import { serverSupabaseConfigured } from "@/lib/env-server";
import { initials } from "@/lib/utils";
import { BookingWidget } from "./booking-widget";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!serverSupabaseConfigured) {
    return { title: "Book an appointment" };
  }

  const page = await getPublicBookingPage(slug);
  if (!page) return { title: "Booking page not found" };

  const description =
    page.business.description ||
    `Book an appointment with ${page.business.name} online.`;

  return {
    title: `Book with ${page.business.name}`,
    description,
    openGraph: {
      title: `Book with ${page.business.name}`,
      description,
      type: "website",
    },
  };
}

export default async function PublicBookingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!serverSupabaseConfigured) {
    return (
      <div className="mx-auto flex min-h-svh w-full max-w-md flex-col justify-center gap-4 px-5 py-10">
        <SetupNotice />
      </div>
    );
  }

  const page = await getPublicBookingPage(slug);

  if (!page || !page.business.is_published) {
    notFound();
  }

  const { business, services, bookingDates } = page;

  return (
    <div className="relative min-h-svh overflow-x-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_50%_at_50%_0%,#e9f3f0_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(to_right,#e1e6e3_1px,transparent_1px),linear-gradient(to_bottom,#e1e6e3_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_40%_at_50%_0%,black,transparent)]"
      />

      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-6">
        <Logo />
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-xs font-medium text-ink-soft transition-colors hover:text-ink"
        >
          Powered by Bookora
        </Link>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl space-y-5 px-5 pb-16 focus:outline-none"
      >
        <section className="animate-fade-up rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-xl font-semibold text-white shadow-sm">
              {initials(business.name)}
            </div>
            <div className="space-y-2">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {business.category || "Appointments"}
                </p>
                <h1 className="text-3xl font-semibold leading-tight tracking-[-0.03em]">
                  {business.name}
                </h1>
              </div>

              {business.description ? (
                <p className="max-w-xl text-sm leading-relaxed text-ink-soft">
                  {business.description}
                </p>
              ) : null}

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-ink-soft">
                {business.address ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" aria-hidden />
                    {business.address}
                  </span>
                ) : null}
                {business.phone ? (
                  <a
                    href={`tel:${business.phone}`}
                    className="-my-2 inline-flex min-h-11 items-center gap-1.5 py-2 transition-colors hover:text-ink"
                  >
                    <Phone className="size-3.5" aria-hidden />
                    {business.phone}
                  </a>
                ) : null}
                {business.email ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="-my-2 inline-flex min-h-11 items-center gap-1.5 py-2 transition-colors hover:text-ink"
                  >
                    <Mail className="size-3.5" aria-hidden />
                    {business.email}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="animate-fade-up rounded-2xl border border-line bg-surface p-6 shadow-card anim-delay-1 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-line pb-4 text-sm text-ink-soft">
            <CalendarCheck className="size-4 text-brand" aria-hidden />
            Book an appointment
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs">
              <Clock3 className="size-3.5" aria-hidden />
              Times in {business.timezone.replace("_", " ")}
            </span>
          </div>

          <BookingWidget
            slug={business.slug}
            services={services}
            bookingDates={bookingDates}
            currency={business.currency}
          />
        </section>

        <p className="text-center text-xs text-ink-soft">
          Having trouble? Contact {business.name}
          {business.phone ? ` on ${business.phone}` : ""}.
        </p>
      </main>
    </div>
  );
}
