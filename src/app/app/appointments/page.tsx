import { CalendarDays, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getAppointments } from "@/lib/appointments";
import { requireBusiness } from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { AppointmentFilter } from "@/lib/types";
import {
  formatDateShort,
  formatRelativeDay,
  formatTime,
} from "@/lib/time";

export const metadata: Metadata = { title: "Appointments" };

const FILTERS: { value: AppointmentFilter; label: string }[] = [
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "cancelled", label: "Cancelled" },
  { value: "all", label: "All" },
];

function normalizeFilter(value?: string): AppointmentFilter {
  return FILTERS.some((filter) => filter.value === value)
    ? (value as AppointmentFilter)
    : "upcoming";
}

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const params = await searchParams;
  const filter = normalizeFilter(params.filter);
  const { supabase, business } = await requireBusiness("/app/appointments");
  const appointments = await getAppointments(supabase, business, filter);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        description="Every booking made through your page, in your business timezone."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav
          className="flex flex-wrap gap-2"
          aria-label="Filter appointments"
        >
          {FILTERS.map((option) => {
            const active = filter === option.value;
            return (
              <Link
                key={option.value}
                href={`/app/appointments?filter=${option.value}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-brand bg-brand text-white shadow-sm"
                    : "border-line-strong bg-surface text-ink-soft hover:border-brand/40 hover:text-ink",
                )}
              >
                {option.label}
              </Link>
            );
          })}
        </nav>

        {appointments.length > 0 ? (
          <p className="text-xs text-ink-soft">
            {appointments.length}{" "}
            {appointments.length === 1 ? "appointment" : "appointments"}
          </p>
        ) : null}
      </div>

      <Card>
        {appointments.length === 0 ? (
          <EmptyState
            icon={<CalendarDays className="size-5" aria-hidden />}
            title={
              filter === "upcoming"
                ? "No upcoming appointments"
                : filter === "cancelled"
                  ? "No cancelled appointments"
                  : filter === "past"
                    ? "No past appointments yet"
                    : "No appointments yet"
            }
            description={
              business.is_published
                ? "Bookings made through your public page will appear here."
                : "Publish your booking page to start receiving appointments."
            }
            action={
              <Link
                href="/app/booking-page"
                className={buttonStyles({ variant: "secondary", size: "sm" })}
              >
                {business.is_published ? "View booking page" : "Publish your page"}
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-line">
            {appointments.map((appointment) => (
              <li key={appointment.id}>
                <Link
                  href={`/app/appointments/${appointment.id}`}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-canvas focus-visible:bg-canvas sm:px-6"
                >
                  <div className="w-20 shrink-0 sm:w-24">
                    <p className="text-xs font-medium text-brand">
                      {formatRelativeDay(appointment.start_time, business.timezone)}
                    </p>
                    <p className="text-sm font-semibold">
                      {formatTime(appointment.start_time, business.timezone)}
                    </p>
                    <p className="text-xs text-ink-soft">
                      {formatDateShort(appointment.start_time, business.timezone)}
                    </p>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {appointment.customers?.name ?? "Customer"}
                    </p>
                    <p className="truncate text-xs text-ink-soft">
                      {appointment.service_name_snapshot}
                      {" · "}
                      {appointment.duration_minutes_snapshot} min
                    </p>
                    <div className="mt-1.5 sm:hidden">
                      <StatusBadge status={appointment.status} />
                    </div>
                  </div>

                  <div className="hidden sm:block">
                    <StatusBadge status={appointment.status} />
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-ink-soft" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
