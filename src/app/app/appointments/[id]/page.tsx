import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Mail,
  Phone,
  User,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  cancelAppointmentAction,
  completeAppointmentAction,
} from "@/app/actions/appointments";
import { ConfirmSubmit } from "@/components/app/confirm-submit";
import { PageHeader } from "@/components/app/page-header";
import { Alert } from "@/components/ui/alert";
import { StatusBadge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { getAppointmentById } from "@/lib/appointments";
import { requireBusiness } from "@/lib/auth";
import { formatDateLong, formatTimeRange } from "@/lib/time";
import { formatDuration, formatMoney } from "@/lib/utils";

export const metadata: Metadata = { title: "Appointment" };

export default async function AppointmentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ updated?: string; error?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const { supabase, business } = await requireBusiness("/app/appointments");
  const appointment = await getAppointmentById(supabase, business, id);

  if (!appointment) notFound();

  const timezone = business.timezone;
  const customer = appointment.customers;
  const isConfirmed = appointment.status === "confirmed";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/app/appointments"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All appointments
      </Link>

      <PageHeader
        title="Appointment details"
        description={formatDateLong(appointment.start_time, timezone)}
        action={<StatusBadge status={appointment.status} />}
      />

      {query.updated ? (
        <Alert tone="success" title="Appointment updated">
          {query.updated === "cancelled"
            ? "The appointment was cancelled and the time is available again."
            : "The appointment is marked as completed."}
        </Alert>
      ) : null}

      {query.error ? (
        <Alert tone="error" title="Could not update that appointment">
          It may have already been changed. Refresh and try again.
        </Alert>
      ) : null}

      <Card>
        <CardHeader title="When" />
        <CardBody className="grid gap-4 sm:grid-cols-2">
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
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Service" />
        <CardBody className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">
              {appointment.service_name_snapshot}
            </p>
            <p className="text-xs text-ink-soft">
              {formatDuration(appointment.duration_minutes_snapshot)}
            </p>
          </div>
          <p className="text-lg font-semibold">
            {formatMoney(
              appointment.price_snapshot,
              appointment.currency_snapshot,
            )}
          </p>
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Customer" />
        <CardBody className="space-y-3">
          <div className="flex items-start gap-3">
            <User className="mt-0.5 size-4 text-brand" aria-hidden />
            <div>
              <p className="text-xs text-ink-soft">Name</p>
              <p className="text-sm font-medium">{customer?.name ?? "—"}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {customer?.phone ? (
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 text-brand" aria-hidden />
                <div>
                  <p className="text-xs text-ink-soft">Phone</p>
                  <a
                    href={`tel:${customer.phone}`}
                    className="text-sm font-medium hover:underline"
                  >
                    {customer.phone}
                  </a>
                </div>
              </div>
            ) : null}
            {customer?.email ? (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 text-brand" aria-hidden />
                <div>
                  <p className="text-xs text-ink-soft">Email</p>
                  <a
                    href={`mailto:${customer.email}`}
                    className="text-sm font-medium hover:underline"
                  >
                    {customer.email}
                  </a>
                </div>
              </div>
            ) : null}
          </div>
          {appointment.customer_note ? (
            <div className="rounded-xl bg-canvas px-4 py-3">
              <p className="text-xs font-medium text-ink-soft">Note from customer</p>
              <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">
                {appointment.customer_note}
              </p>
            </div>
          ) : null}
        </CardBody>
      </Card>

      {isConfirmed ? (
        <Card>
          <CardHeader
            title="Manage appointment"
            description="Cancelling frees the time immediately. Completed visits stay in your history."
          />
          <CardBody className="flex flex-wrap gap-3">
            <form action={completeAppointmentAction}>
              <input type="hidden" name="id" value={appointment.id} />
              <ConfirmSubmit
                message="Mark this appointment as completed?"
                pendingLabel="Completing…"
              >
                Mark completed
              </ConfirmSubmit>
            </form>
            <form action={cancelAppointmentAction}>
              <input type="hidden" name="id" value={appointment.id} />
              <ConfirmSubmit
                message="Cancel this appointment? The customer will not be notified automatically."
                variant="danger"
                pendingLabel="Cancelling…"
              >
                Cancel appointment
              </ConfirmSubmit>
            </form>
          </CardBody>
        </Card>
      ) : (
        <Alert tone="info">
          This appointment is {appointment.status} and can no longer be changed.
        </Alert>
      )}
    </div>
  );
}
