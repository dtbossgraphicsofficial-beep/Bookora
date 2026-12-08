"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireBusiness } from "@/lib/auth";
import { updateAppointmentStatus } from "@/lib/appointments";
import { text } from "@/lib/form";

function revalidateAppointmentPages(slug: string) {
  revalidatePath("/app");
  revalidatePath("/app/appointments");
  revalidatePath(`/book/${slug}`);
}

export async function cancelAppointmentAction(formData: FormData) {
  const { supabase, business } = await requireBusiness("/app/appointments");
  const id = text(formData, "id");

  if (!z.uuid().safeParse(id).success) {
    redirect("/app/appointments");
  }

  const result = await updateAppointmentStatus(
    supabase,
    business,
    id,
    "cancelled",
  );

  revalidateAppointmentPages(business.slug);
  redirect(
    `/app/appointments/${id}?${result.ok ? "updated=cancelled" : "error=update"}`,
  );
}

export async function completeAppointmentAction(formData: FormData) {
  const { supabase, business } = await requireBusiness("/app/appointments");
  const id = text(formData, "id");

  if (!z.uuid().safeParse(id).success) {
    redirect("/app/appointments");
  }

  const result = await updateAppointmentStatus(
    supabase,
    business,
    id,
    "completed",
  );

  revalidateAppointmentPages(business.slug);
  redirect(
    `/app/appointments/${id}?${result.ok ? "updated=completed" : "error=update"}`,
  );
}
