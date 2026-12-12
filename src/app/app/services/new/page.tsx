import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/app/page-header";
import { Card, CardBody } from "@/components/ui/card";
import { requireBusiness } from "@/lib/auth";
import { ServiceForm } from "../service-form";

export const metadata: Metadata = { title: "New service" };

export default async function NewServicePage() {
  const { business } = await requireBusiness("/app/services/new");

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
        title="Add a service"
        description="Give it a clear name, a realistic duration and a price. You can change it later."
      />

      <Card>
        <CardBody>
          <ServiceForm mode="create" businessCurrency={business.currency} />
        </CardBody>
      </Card>
    </div>
  );
}
