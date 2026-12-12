import {
  CalendarCheck,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Phone,
  User,
  XCircle,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Logo } from "@/components/brand/logo";
import { SetupNotice } from "@/components/setup-notice";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { getAppointmentByToken } from "@/lib/bookings";
import { serverSupabaseConfigured } from "@/lib/env-server";
import { formatDateLong, formatTimeRange } from "@/lib/time";
import { formatDuration, formatMoney } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Booking confirmation",
  robots: { index: false, follow: false },
};

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  if (!serverSupabaseConfigured) {
    return (
      <div className="mx-auto flex min-h-svh w-full max-w-md flex-col justify-center gap-4 px-5 py-10">
        <SetupNotice />
      </div>
    );
  }

  const appointment = await getAppointmentByToken(token);
  if (!appointment) notFound();

  const business = appointment.businesses;
  const timezone = business?.timezone ?? "UTC";
  const isConfirmed = appointment.status === "confirmed";
  const isCancelled = appointment.status === "cancelled";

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

      <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 py-6">
        <Logo />
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-2xl space-y-5 px-5 pb-16 focus:outline-none"
      >
        <section className="animate-fade-up rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
          <div className="flex items-start gap-4">
            <span
              className={
                isConfirmed
                  ? "flex size-12 shrink-0 animate-scale-in items-center justify-center rounded-2xl bg-success-soft text-success"
                  : isCancelled
                    ? "flex size-12 shrink-0 animate-scale-in items-center justify-center rounded-2xl bg-danger-soft text-danger"
                    : "flex size-12 shrink-0 animate-scale-in items-center justify-center rounded-2xl bg-brand-soft text-brand"
              }
            >
              {isCancelled ? (
                <XCircle className="size-6" aria-hidden />
              ) : (
                <CalendarCheck className="size-6" aria-hidden />
              )}
            </span>
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold tracking-[-0.025em]">
                {isConfirmed
                  ? "Your appointment is confirmed"
                  : isCancelled
                    ? "This appointment was cancelled"
                    : "Appointment completed"}
              </h1>
              <p className="text-sm leading-relaxed text-ink-soft">
                {isConfirmed
                  ? `We've let ${business?.name ?? "the business"} know. Keep this page for your reference.`
                  : isCancelled
                    ? "Contact the business if you think this was a mistake."
                    : "Thanks for visiting. You can book again at any time."}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 rounded-xl border border-line bg-canvas p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-ink-soft">Reference</p>
              <code className="rounded-md border border-line bg-surface px-2 py-1 text-xs font-medium">
                {appointment.id.slice(0, 8).toUpperCase()}
              </code>
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-ink-soft">Status</p>
              <Badge
                tone={
                  isConfirmed ? "success" : isCancelled ? "danger" : "brand"
                }
              >
                {isConfirmed
                  ? "Confirmed"
                  : isCancelled
                    ? "Cancelled"
                    : "Completed"}
              </Badge>
            </div>

            <div className="h-px bg-line" />

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 size-4 text-brand" aria-hidden />
                <div>
                  <p className="text-xs text-ink-soft">Date</p>
                  <p className="text-sm font-medium">
                    {formatDateLong(appointment.start_time, timezone)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 size-4 text-brand" aria-hidden />
                <div>
                  <p className="text-xs text-ink-soft">Time</p>
                  <p className="text-sm font-medium">
                    {formatTimeRange(
                      appointment.start_time,
                      appointment.end_time,
                      timezone,
                    )}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {formatDuration(appointment.duration_minutes_snapshot)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarCheck className="mt-0.5 size-4 text-brand" aria-hidden />
                <div>
                  <p className="text-xs text-ink-soft">Service</p>
                  <p className="text-sm font-medium">
                    {appointment.service_name_snapshot}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {formatMoney(
                      appointment.price_snapshot,
                      appointment.currency_snapshot,
                    )}
                  </p>
                </div>
              </div>

              {appointment.customers?.name ? (
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 size-4 text-brand" aria-hidden />
                  <div>
                    <p className="text-xs text-ink-soft">Booked for</p>
                    <p className="text-sm font-medium">
                      {appointment.customers.name}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            {appointment.customer_note ? (
              <div className="rounded-xl border border-line bg-surface px-3 py-2.5">
                <p className="text-xs text-ink-soft">Your note</p>
                <p className="mt-0.5 whitespace-pre-line text-sm">
                  {appointment.customer_note}
                </p>
              </div>
            ) : null}
          </div>

          {business ? (
            <div className="mt-5 space-y-2 border-t border-line pt-5">
              <p className="text-lg font-semibold">{business.name}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-soft">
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
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="size-3.5" aria-hidden />
                  Times shown in {timezone.replace("_", " ")}
                </span>
              </div>
            </div>
          ) : null}
        </section>

        <div className="animate-fade-up flex flex-col gap-2 anim-delay-1 sm:flex-row">
          {business ? (
            <Link
              href={`/book/${business.slug}`}
              className={buttonStyles({ variant: "secondary", className: "w-full" })}
            >
              Book another appointment
            </Link>
          ) : null}
          <Link
            href="/"
            className={buttonStyles({ variant: "ghost", className: "w-full" })}
          >
            Back to Bookora
          </Link>
        </div>

        <p className="text-center text-xs leading-relaxed text-ink-soft">
          Need to change or cancel this appointment? Contact the business
          directly. Customer self-service cancellation is not available yet.
        </p>
      </main>
    </div>
  );
}
