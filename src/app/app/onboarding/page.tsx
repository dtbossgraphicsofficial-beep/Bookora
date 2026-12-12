import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Globe2,
  Link2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BookingLinkCard } from "@/components/app/booking-link-card";
import { PageHeader } from "@/components/app/page-header";
import { PublishForm } from "@/components/app/publish-form";
import { Alert } from "@/components/ui/alert";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { getBusinessForUser, requireUser } from "@/lib/auth";
import { getRequestOrigin } from "@/lib/request-url";
import { CreateBusinessForm } from "./create-business-form";
import { getTimezones } from "@/lib/time";

export const metadata: Metadata = { title: "Set up your business" };

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string }>;
}) {
  const params = await searchParams;
  const { user, supabase } = await requireUser("/app/onboarding");
  const business = await getBusinessForUser(supabase, user.id);

  if (!business) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader
          title="Set up your business"
          description="Start with the details customers will see. You can change everything later."
        />
        <Card>
          <CardHeader
            title="Business details"
            description="This creates your business and a draft booking page."
          />
          <CardBody>
            <CreateBusinessForm timezones={getTimezones()} />
          </CardBody>
        </Card>
      </div>
    );
  }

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

  const hasServices = (serviceCount ?? 0) > 0;
  const hasHours = (openDayCount ?? 0) > 0;
  const canPublish = hasServices && hasHours;
  const baseUrl = await getRequestOrigin();
  const bookingUrl = `${baseUrl}/book/${business.slug}`;

  const steps = [
    {
      title: "Business details",
      description: "Name, description, contact information and timezone.",
      done: true,
      href: "/app/booking-page",
      cta: "Review details",
    },
    {
      title: "Add a service",
      description: "Customers need at least one active service to choose from.",
      done: hasServices,
      href: hasServices ? "/app/services" : "/app/services/new",
      cta: hasServices ? "Manage services" : "Add a service",
    },
    {
      title: "Set opening hours",
      description: "Tell Bookora which days you work and when.",
      done: hasHours,
      href: "/app/availability",
      cta: hasHours ? "Review hours" : "Set hours",
    },
    {
      title: "Publish your page",
      description: "Make the booking page live and share the link.",
      done: business.is_published,
      href: "/app/booking-page",
      cta: "Publishing settings",
    },
  ];

  const completedSteps = steps.filter((step) => step.done).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title={`Finish setting up ${business.name}`}
        description={`${completedSteps} of ${steps.length} steps complete. Your page becomes bookable once everything is in place.`}
        action={
          <Link href="/app" className={buttonStyles({ variant: "secondary" })}>
            Go to dashboard
          </Link>
        }
      />

      {params.created ? (
        <Alert tone="success" title="Business created">
          Now add a service and your opening hours, then publish the page.
        </Alert>
      ) : null}

      <div
        className="h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Setup progress"
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={completedSteps}
      >
        <div
          aria-hidden
          className="h-full rounded-full bg-brand transition-all"
          style={{ width: `${(completedSteps / steps.length) * 100}%` }}
        />
      </div>

      <Card>
        <CardHeader
          title="Setup checklist"
          description="Bookora keeps this visible until the page is ready."
        />
        <CardBody className="divide-y divide-line p-0">
          {steps.map((step) => (
            <div
              key={step.title}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex items-start gap-3">
                {step.done ? (
                  <CheckCircle2
                    role="img"
                    className="mt-0.5 size-5 shrink-0 text-success"
                    aria-label="Complete"
                  />
                ) : (
                  <Circle
                    role="img"
                    className="mt-0.5 size-5 shrink-0 text-line-strong"
                    aria-label="Not complete"
                  />
                )}
                <div>
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-sm text-ink-soft">{step.description}</p>
                </div>
              </div>
              <Link
                href={step.href}
                aria-label={`${step.cta}: ${step.title}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-medium text-brand hover:underline sm:ml-4"
              >
                {step.cta}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Publishing"
          description={
            business.is_published
              ? "Your page is live. Customers with the link can book."
              : "Publish when your services and hours are ready."
          }
          action={
            business.is_published ? (
              <Link
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
              >
                View page
                <ExternalLink className="size-3.5" aria-hidden />
              </Link>
            ) : null
          }
        />
        <CardBody className="space-y-4">
          {business.is_published ? (
            <BookingLinkCard url={bookingUrl} published compact />
          ) : (
            <div className="rounded-xl border border-dashed border-line-strong bg-canvas px-4 py-3 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="size-4 text-ink-soft" aria-hidden />
                Your public link will be{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs">
                  /book/{business.slug}
                </code>
              </span>
            </div>
          )}

          {!business.is_published ? (
            <div className="space-y-3">
              <PublishForm published={false} canPublish={canPublish} />
              {!canPublish ? (
                <p className="flex items-center gap-2 text-xs text-ink-soft">
                  <Link2 className="size-3.5" aria-hidden />
                  Add an active service and at least one open day to unlock
                  publishing.
                </p>
              ) : null}
            </div>
          ) : null}
        </CardBody>
      </Card>
    </div>
  );
}
