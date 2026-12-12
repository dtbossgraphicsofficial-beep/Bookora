import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";

import { PageHeader } from "@/components/app/page-header";
import { Card, CardBody } from "@/components/ui/card";
import { requireBusiness } from "@/lib/auth";
import { ServiceForm } from "../../service-form";

export const metadata: Metadata = { title: "Edit service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase, business } = await requireBusiness("/app/services");

  if (!z.uuid().safeParse(id).success) notFound();

  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("id", id)
    .eq("business_id", business.id)
    .maybeSingle();

  if (!service) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/app/services"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Services
      </Link>

      <PageHeader
        title={`Edit ${service.name}`}
        description="Changes apply to new bookings only. Existing appointments keep their original details."
      />

      <Card>
        <CardBody>
          <ServiceForm
            mode="edit"
            businessCurrency={business.currency}
            defaultValues={{
              id: service.id,
              name: service.name,
              description: service.description,
              duration_minutes: service.duration_minutes,
              price: service.price,
              currency: service.currency,
              is_active: service.is_active,
            }}
          />
        </CardBody>
      </Card>
    </div>
  );
}
