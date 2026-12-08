"use server";

import { revalidatePath } from "next/cache";

import type { ActionState } from "@/lib/action-state";
import { requireBusiness } from "@/lib/auth";
import { businessHoursSchema } from "@/lib/validation";

export async function saveHoursAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, business } = await requireBusiness("/app/availability");

  const hours = Array.from({ length: 7 }, (_, day) => {
    const isClosed = formData.get(`day_${day}_closed`) === "on";
    const fallback = isClosed ? "00:00" : "";
    return {
      day_of_week: day,
      is_closed: isClosed,
      opening_time: formData.get(`day_${day}_open`)?.toString() || fallback,
      closing_time: formData.get(`day_${day}_close`)?.toString() || fallback,
    };
  });

  const parsed = businessHoursSchema.safeParse(hours);

  if (!parsed.success) {
    return {
      error: "Please check your opening hours.",
      fieldErrors: {
        hours: parsed.error.issues.map((issue) => issue.message),
      },
    };
  }

  const { error } = await supabase.from("business_hours").upsert(
    parsed.data.map((hour) => ({
      business_id: business.id,
      day_of_week: hour.day_of_week,
      is_closed: hour.is_closed,
      opening_time: hour.opening_time,
      closing_time: hour.closing_time,
    })),
    { onConflict: "business_id,day_of_week" },
  );

  if (error) {
    return { error: "We could not save your opening hours. Please try again." };
  }

  revalidatePath("/app/availability");
  revalidatePath("/app");
  revalidatePath(`/book/${business.slug}`);

  return { success: true, message: "Opening hours saved." };
}
