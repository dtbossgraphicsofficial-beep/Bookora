import { Pencil, Plus, Power, Scissors } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { toggleServiceAction } from "@/app/actions/services";
import { PageHeader } from "@/components/app/page-header";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { requireBusiness } from "@/lib/auth";
import { formatDuration, formatMoney } from "@/lib/utils";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; updated?: string }>;
}) {
  const params = await searchParams;
  const { supabase, business } = await requireBusiness("/app/services");

  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("business_id", business.id)
    .order("created_at", { ascending: true });

  const list = services ?? [];
  const activeCount = list.filter((service) => service.is_active).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Services"
        description={`${activeCount} active of ${list.length} total. Durations decide how much time each booking takes.`}
        action={
          <Link href="/app/services/new" className={buttonStyles()}>
            <Plus className="size-4" aria-hidden />
            Add service
          </Link>
        }
      />

      {params.created ? (
        <Alert tone="success" title="Service created">
          It is now listed on your booking page if it is active.
        </Alert>
      ) : null}
      {params.updated ? (
        <Alert tone="success" title="Service updated">
          Your changes have been saved.
        </Alert>
      ) : null}

      <Card>
        {list.length === 0 ? (
          <EmptyState
            icon={<Scissors className="size-5" aria-hidden />}
            title="No services yet"
            description="Add your first service with a duration and price so customers have something to book."
            action={
              <Link
                href="/app/services/new"
                className={buttonStyles({ variant: "secondary", size: "sm" })}
              >
                Add your first service
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-line">
            {list.map((service) => (
              <li
                key={service.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{service.name}</p>
                    {service.is_active ? (
                      <Badge tone="success">Active</Badge>
                    ) : (
                      <Badge tone="neutral">Hidden</Badge>
                    )}
                  </div>
                  {service.description ? (
                    <p className="line-clamp-2 max-w-xl text-sm text-ink-soft">
                      {service.description}
                    </p>
                  ) : null}
                  <p className="text-xs text-ink-soft">
                    {formatDuration(service.duration_minutes)}
                    {" · "}
                    {formatMoney(service.price, service.currency)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <form action={toggleServiceAction}>
                    <input type="hidden" name="id" value={service.id} />
                    <input
                      type="hidden"
                      name="next"
                      value={service.is_active ? "false" : "true"}
                    />
                    <button
                      type="submit"
                      aria-label={`${service.is_active ? "Hide" : "Activate"} ${service.name}`}
                      className={buttonStyles({
                        variant: "ghost",
                        size: "sm",
                        className: "h-11 gap-1.5",
                      })}
                    >
                      <Power className="size-4" aria-hidden />
                      {service.is_active ? "Hide" : "Activate"}
                    </button>
                  </form>
                  <Link
                    href={`/app/services/${service.id}/edit`}
                    aria-label={`Edit ${service.name}`}
                    className={buttonStyles({
                      variant: "secondary",
                      size: "sm",
                      className: "h-11",
                    })}
                  >
                    <Pencil className="size-4" aria-hidden />
                    Edit
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {list.length > 0 ? (
        <p className="text-xs leading-relaxed text-ink-soft">
          Hiding a service removes it from your booking page and blocks new
          bookings. Existing appointments keep their original service details.
        </p>
      ) : null}
    </div>
  );
}
