"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import type { ActionState } from "@/lib/action-state";
import { getBusinessForUser, requireBusiness, requireUser } from "@/lib/auth";
import { text } from "@/lib/form";
import {
  businessProfileSchema,
  fieldErrors,
} from "@/lib/validation";

const DEFAULT_HOURS = Array.from({ length: 7 }, (_, day) => ({
  day_of_week: day,
  is_closed: day === 0,
  opening_time: day === 6 ? "10:00" : "09:00",
  closing_time: day === 6 ? "14:00" : "17:00",
}));

function profileFromForm(formData: FormData) {
  return {
    name: text(formData, "name"),
    slug: text(formData, "slug"),
    category: text(formData, "category"),
    description: text(formData, "description"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    address: text(formData, "address"),
    timezone: text(formData, "timezone"),
    currency: text(formData, "currency"),
  };
}

function revalidateBusiness(slug: string) {
  revalidatePath("/app");
  revalidatePath("/app/booking-page");
  revalidatePath("/app/onboarding");
  revalidatePath("/book/" + slug);
}

export async function createBusinessAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user, supabase } = await requireUser("/app/onboarding");

  const existing = await getBusinessForUser(supabase, user.id);
  if (existing) redirect("/app");

  const parsed = businessProfileSchema.safeParse(profileFromForm(formData));

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }

  const { data, error } = await supabase
    .from("businesses")
    .insert({
      user_id: user.id,
      name: parsed.data.name,
      slug: parsed.data.slug,
      category: parsed.data.category || "Other",
      description: parsed.data.description,
      phone: parsed.data.phone,
      email: parsed.data.email,
      address: parsed.data.address,
      timezone: parsed.data.timezone,
      currency: parsed.data.currency,
      is_published: false,
    })
    .select("id, slug")
    .single();

  if (error) {
    if (error.code === "23505") {
      return {
        error: "That booking link is already taken.",
        fieldErrors: {
          slug: ["This link is already in use. Try a different one."],
        },
      };
    }
    return { error: "We could not create your business. Please try again." };
  }

  const { error: hoursError } = await supabase.from("business_hours").insert(
    DEFAULT_HOURS.map((hour) => ({ ...hour, business_id: data.id })),
  );

  if (hoursError) {
    console.error("Failed to create default hours", hoursError.message);
  }

  revalidateBusiness(data.slug);
  redirect("/app/onboarding?created=1");
}

export async function updateBusinessAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, business } = await requireBusiness("/app/booking-page");
  const parsed = businessProfileSchema.safeParse(profileFromForm(formData));

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    };
  }

  const { error } = await supabase
    .from("businesses")
    .update({
      name: parsed.data.name,
      slug: parsed.data.slug,
      category: parsed.data.category || "Other",
      description: parsed.data.description,
      phone: parsed.data.phone,
      email: parsed.data.email,
      address: parsed.data.address,
      timezone: parsed.data.timezone,
      currency: parsed.data.currency,
    })
    .eq("id", business.id)
    .eq("user_id", business.user_id);

  if (error) {
    if (error.code === "23505") {
      return {
        error: "That booking link is already taken.",
        fieldErrors: {
          slug: ["This link is already in use. Try a different one."],
        },
      };
    }
    return { error: "We could not save your changes. Please try again." };
  }

  if (business.slug !== parsed.data.slug) {
    revalidatePath(`/book/${business.slug}`);
  }
  revalidateBusiness(parsed.data.slug);

  return {
    success: true,
    message: "Business details saved.",
  };
}

export async function savePublishedAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, business } = await requireBusiness("/app/booking-page");
  const wanted = text(formData, "is_published") === "true";

  if (wanted) {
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

    if (!serviceCount) {
      return {
        error: "Add at least one active service before publishing.",
      };
    }

    if (!openDayCount) {
      return {
        error: "Set at least one open day before publishing.",
      };
    }
  }

  const { error } = await supabase
    .from("businesses")
    .update({ is_published: wanted })
    .eq("id", business.id)
    .eq("user_id", business.user_id);

  if (error) {
    return { error: "We could not update your booking page. Please try again." };
  }

  revalidateBusiness(business.slug);

  return {
    success: true,
    message: wanted
      ? "Your booking page is live. Share the link with customers."
      : "Your booking page is now hidden from customers.",
  };
}

export async function checkSlugAction(slug: string) {
  const parsed = z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])$/)
    .safeParse(slug);

  if (!parsed.success) return { available: false as const, reason: "invalid" };

  const { supabase } = await requireUser();
  const { data } = await supabase
    .from("businesses")
    .select("id")
    .eq("slug", parsed.data)
    .maybeSingle();

  return { available: !data, reason: data ? "taken" : "ok" };
}
