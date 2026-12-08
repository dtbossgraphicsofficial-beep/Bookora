"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { ActionState } from "@/lib/action-state";
import { requireUser } from "@/lib/auth";
import { text } from "@/lib/form";

export async function updateProfileAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user, supabase } = await requireUser("/app/settings");

  const parsed = z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(80, "Use 80 characters or fewer.")
    .safeParse(text(formData, "name"));

  if (!parsed.success) {
    return {
      error: "Please check the highlighted field.",
      fieldErrors: { name: [parsed.error.issues[0]?.message ?? "Invalid name."] },
    };
  }

  const { error } = await supabase
    .from("profiles")
    .upsert({ id: user.id, name: parsed.data }, { onConflict: "id" });

  if (error) {
    return { error: "We could not save your profile. Please try again." };
  }

  revalidatePath("/app/settings");
  revalidatePath("/app");

  return { success: true, message: "Profile updated." };
}
