"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { ActionState } from "@/lib/action-state";
import { requireBusiness } from "@/lib/auth";
import { checked, text } from "@/lib/form";
import { fieldErrors, serviceFormSchema } from "@/lib/validation";

function serviceFromForm(formData: FormData) {
  return {
    name: text(formData, "name"),
    description: text(formData, "description"),
    duration_minutes: text(formData, "duration_minutes"),
    price: text(formData, "price"),
    currency: text(formData, "currency"),
  };
}

function revalidateServicePages(slug: string) {
  revalidatePath("/app");
  revalidatePath("/app/services");
  revalidatePath(`/book/${slug}`);
}

export async function createServiceAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, business } = await requireBusiness("/app/services/new");
  const parsed = serviceFormSchema.safeParse(serviceFromForm(formData));

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }

  const { error } = await supabase.from("services").insert({
    business_id: business.id,
    name: parsed.data.name,
    description: parsed.data.description,
    duration_minutes: parsed.data.duration_minutes,
    price: parsed.data.price,
    currency: parsed.data.currency || business.currency,
    is_active: checked(formData, "is_active"),
  });

  if (error) {
    return { error: "We could not save this service. Please try again." };
  }

  revalidateServicePages(business.slug);
  redirect("/app/services?created=1");
}

export async function updateServiceAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, business } = await requireBusiness("/app/services");
  const id = text(formData, "id");

  if (!z.uuid().safeParse(id).success) {
    return { error: "That service could not be found." };
  }

  const parsed = serviceFormSchema.safeParse(serviceFromForm(formData));
  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }

  const { error } = await supabase
    .from("services")
    .update({
      name: parsed.data.name,
      description: parsed.data.description,
      duration_minutes: parsed.data.duration_minutes,
      price: parsed.data.price,
      currency: parsed.data.currency || business.currency,
      is_active: checked(formData, "is_active"),
    })
    .eq("id", id)
    .eq("business_id", business.id);

  if (error) {
    return { error: "We could not save this service. Please try again." };
  }

  revalidateServicePages(business.slug);
  redirect("/app/services?updated=1");
}

export async function toggleServiceAction(formData: FormData) {
  const { supabase, business } = await requireBusiness("/app/services");
  const id = text(formData, "id");
  const next = text(formData, "next") === "true";

  if (!z.uuid().safeParse(id).success) {
    redirect("/app/services");
  }

  const { error } = await supabase
    .from("services")
    .update({ is_active: next })
    .eq("id", id)
    .eq("business_id", business.id);

  if (error) {
    console.error("Failed to toggle service", error.message);
  }

  revalidateServicePages(business.slug);
  redirect("/app/services");
}
