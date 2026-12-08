import { Clock3, Info } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/app/page-header";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { requireBusiness } from "@/lib/auth";
import {
  BOOKING_HORIZON_DAYS,
  MIN_NOTICE_MINUTES,
  SLOT_INTERVAL_MINUTES,
} from "@/lib/constants";
import { HoursForm, type HourRow } from "./hours-form";

export const metadata: Metadata = { title: "Availability" };

const DEFAULT_HOURS: HourRow[] = Array.from({ length: 7 }, (_, day) => ({
  day_of_week: day,
  is_closed: day === 0,
  opening_time: day === 6 ? "10:00" : "09:00",
  closing_time: day === 6 ? "14:00" : "17:00",
}));

export default async function AvailabilityPage() {
  const { supabase, business } = await requireBusiness("/app/availability");

  const { data } = await supabase
    .from("business_hours")
    .select("day_of_week, is_closed, opening_time, closing_time")
    .eq("business_id", business.id);

  const byDay = new Map((data ?? []).map((hour) => [hour.day_of_week, hour]));

  const hours: HourRow[] = DEFAULT_HOURS.map((fallback) => {
    const existing = byDay.get(fallback.day_of_week);
    if (!existing) return fallback;
    return {
      day_of_week: fallback.day_of_week,
      is_closed: existing.is_closed,
      opening_time: existing.opening_time,
      closing_time: existing.closing_time,
    };
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Availability"
        description="Set the days and hours you take appointments. Days marked closed never show bookable times."
      />

      <Card>
        <CardHeader
          title="Weekly opening hours"
          description={`Times are interpreted in ${business.timezone}.`}
        />
        <CardBody>
          <HoursForm hours={hours} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="How availability works" />
        <CardBody className="space-y-3 text-sm text-ink-soft">
          <p className="flex items-start gap-2.5">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            Bookable start times are offered every {SLOT_INTERVAL_MINUTES} minutes
            within your opening hours, and each service reserves its full
            duration.
          </p>
          <p className="flex items-start gap-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            Customers can book up to {BOOKING_HORIZON_DAYS} days ahead, and no
            sooner than {MIN_NOTICE_MINUTES} minutes from now. Confirmed
            appointments are removed from availability automatically.
          </p>
          <p>
            One-off closures and blocked time ranges are not part of the first
            release. Close a whole weekday if you are unavailable every week.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
