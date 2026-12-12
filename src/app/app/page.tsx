import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  Globe2,
  Plus,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BookingLinkCard } from "@/components/app/booking-link-card";
import { PageHeader } from "@/components/app/page-header";
import { PublishForm } from "@/components/app/publish-form";
import { StatCard } from "@/components/app/stat-card";
import { StatusBadge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getDashboardData } from "@/lib/appointments";
import { requireBusiness } from "@/lib/auth";
import { getRequestOrigin } from "@/lib/request-url";
import { formatRelativeDay, formatTime } from "@/lib/time";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { supabase, business } = await requireBusiness("/app");
  const data = await getDashboardData(supabase, business);
  const baseUrl = await getRequestOrigin();
  const bookingUrl = `${baseUrl}/book/${business.slug}`;

  const hasServices = data.activeServiceCount > 0;
  const hasHours = data.openDayCount > 0;
  const canPublish = hasServices && hasHours;
  const setupComplete = canPublish && business.is_published;

  const setupSteps = [
    {
      title: "Business details",
      done: true,
      href: "/app/booking-page",
      cta: "Review",
    },
    {
      title: "Active service",
      done: hasServices,
      href: hasServices ? "/app/services" : "/app/services/new",
      cta: hasServices ? "Manage" : "Add",
    },
    {
      title: "Opening hours",
      done: hasHours,
      href: "/app/availability",
      cta: hasHours ? "Review" : "Set",
    },
    {
      title: "Publish your page",
      done: business.is_published,
      href: "/app/onboarding",
      cta: "Finish",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`A snapshot of ${business.name}, in your business timezone.`}
        action={
          business.is_published ? (
            <Link
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({ variant: "secondary" })}
            >
              <Globe2 className="size-4" aria-hidden />
              View booking page
            </Link>
          ) : (
            <Link href="/app/onboarding" className={buttonStyles()}>
              Finish setup
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          )
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Upcoming appointments"
          value={data.upcomingCount}
          hint="Confirmed and still ahead"
          icon={CalendarDays}
          className="animate-fade-up anim-delay-1"
        />
        <StatCard
          label="Today"
          value={data.todayCount}
          hint="Confirmed appointments today"
          icon={Clock3}
          tone="neutral"
          className="animate-fade-up anim-delay-2"
        />
        <StatCard
          label="Completed visits"
          value={data.completedCount}
          hint="All time"
          icon={CheckCircle2}
          tone="success"
          className="animate-fade-up anim-delay-3"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <Card>
          <CardHeader
            title="Next appointments"
            description="The next five confirmed bookings."
            action={
              <Link
                href="/app/appointments"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
              >
                View all
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            }
          />
          {data.nextAppointments.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="size-5" aria-hidden />}
              title="No upcoming appointments yet"
              description="When a customer books through your page, the appointment will appear here."
              action={
                business.is_published ? (
                  <Link
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: "secondary", size: "sm" })}
                  >
                    Open booking page
                  </Link>
                ) : (
                  <Link
                    href="/app/booking-page"
                    className={buttonStyles({ variant: "secondary", size: "sm" })}
                  >
                    Publish your page
                  </Link>
                )
              }
            />
          ) : (
            <div className="divide-y divide-line">
              {data.nextAppointments.map((appointment) => (
                <Link
                  key={appointment.id}
                  href={`/app/appointments/${appointment.id}`}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-canvas focus-visible:bg-canvas sm:px-6"
                >
                  <div className="w-20 shrink-0">
                    <p className="text-xs font-medium text-brand">
                      {formatRelativeDay(appointment.start_time, business.timezone)}
                    </p>
                    <p className="text-sm font-semibold">
                      {formatTime(appointment.start_time, business.timezone)}
                    </p>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {appointment.customers?.name ?? "Customer"}
                    </p>
                    <p className="truncate text-xs text-ink-soft">
                      {appointment.service_name_snapshot}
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
              ))}
            </div>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader
              title="Your booking page"
              description={
                business.is_published
                  ? "Share this link anywhere your customers already are."
                  : "Publish the page when your setup is complete."
              }
            />
            <CardBody className="space-y-4">
              <BookingLinkCard url={bookingUrl} published={business.is_published} compact />
              {!business.is_published ? (
                <PublishForm published={false} canPublish={canPublish} />
              ) : (
                <p className="rounded-xl bg-canvas px-3 py-2.5 text-xs leading-relaxed text-ink-soft">
                  Paste the link into WhatsApp, Instagram, Facebook or your
                  Google Business profile. No integration needed.
                </p>
              )}
            </CardBody>
          </Card>

          {!setupComplete ? (
            <Card>
              <CardHeader
                title="Finish your setup"
                description={`${setupSteps.filter((step) => step.done).length} of ${setupSteps.length} done.`}
              />
              <CardBody className="space-y-1 p-2">
                {setupSteps.map((step) => (
                  <Link
                    key={step.title}
                    href={step.href}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-canvas"
                  >
                    <span className="flex items-center gap-2.5 text-sm">
                      {step.done ? (
                        <CheckCircle2
                          role="img"
                          className="size-4 shrink-0 text-success"
                          aria-label="Complete"
                        />
                      ) : (
                        <Circle
                          role="img"
                          className="size-4 shrink-0 text-line-strong"
                          aria-label="Not complete"
                        />
                      )}
                      {step.title}
                    </span>
                    <span className="text-xs font-medium text-brand">
                      {step.cta}
                    </span>
                  </Link>
                ))}
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardBody className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                <div className="space-y-1">
                  <p className="text-sm font-medium">You&apos;re all set</p>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Your page is published, services are live and opening hours
                    are set. Share the link and keep an eye on bookings here.
                  </p>
                </div>
              </CardBody>
            </Card>
          )}

          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            <Link
              href="/app/services/new"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 text-sm shadow-card transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lift"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Plus className="size-4 text-brand" aria-hidden />
                Add a service
              </span>
              <ChevronRight
                className="size-4 text-ink-soft transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href="/app/availability"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 text-sm shadow-card transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lift"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Clock3 className="size-4 text-brand" aria-hidden />
                Adjust hours
              </span>
              <ChevronRight
                className="size-4 text-ink-soft transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
