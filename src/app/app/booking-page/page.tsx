import { ExternalLink, Globe2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BookingLinkCard } from "@/components/app/booking-link-card";
import { PageHeader } from "@/components/app/page-header";
import { PublishForm } from "@/components/app/publish-form";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { requireBusiness } from "@/lib/auth";
import { getRequestOrigin } from "@/lib/request-url";
import { getTimezones } from "@/lib/time";
import { BusinessProfileForm } from "./business-profile-form";

export const metadata: Metadata = { title: "Booking page" };

export default async function BookingPageSettingsPage() {
  const { supabase, business } = await requireBusiness("/app/booking-page");

  const [{ count: serviceCount }, { count: openDayCount }] = await Promise.all([
    supabase
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("business_id", business.id)
      .eq("is_active", true),
    supabase
      .from("business_hours")
      .select("id", { count: "exact", head: true })
      .eq("business_id", business.id)
      .eq("is_closed", false),
  ]);

  const baseUrl = await getRequestOrigin();
  const bookingUrl = `${baseUrl}/book/${business.slug}`;
  const canPublish = (serviceCount ?? 0) > 0 && (openDayCount ?? 0) > 0;
  const timezones = getTimezones();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Booking page"
        description="What customers see, and the link you share with them."
        action={
          <Link
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand/40"
          >
            <ExternalLink className="size-4" aria-hidden />
            Open page
          </Link>
        }
      />

      <Card>
        <CardHeader
          title="Public link"
          description={
            business.is_published
              ? "Your page is live. Anyone with this link can book."
              : "Publishing will make this link available to customers."
          }
          action={<Globe2 className="size-5 text-ink-soft" aria-hidden />}
        />
        <CardBody className="space-y-4">
          <BookingLinkCard url={bookingUrl} published={business.is_published} />
          <PublishForm published={business.is_published} canPublish={canPublish} />
          {!canPublish ? (
            <p className="text-xs leading-relaxed text-ink-soft">
              Add at least one active service and one open day to publish.
            </p>
          ) : null}
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Business details"
          description="These appear on your public booking page."
        />
        <CardBody>
          <BusinessProfileForm business={business} timezones={timezones} />
        </CardBody>
      </Card>
    </div>
  );
}
