"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import type { ActionState } from "@/lib/action-state";
import { siteUrl, supabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils";
import {
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/lib/validation";

async function baseUrl() {
  if (siteUrl) return siteUrl.replace(/\/$/, "");
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : "http://localhost:3005";
}

function notConfigured(): ActionState {
  return {
    error:
      "Supabase is not configured yet. Add your project keys to .env.local (see the setup page).",
  };
}

export async function signupAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!supabaseConfigured) return notConfigured();

  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { name: parsed.data.name },
      emailRedirectTo: `${await baseUrl()}/auth/callback?next=/app/onboarding`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Supabase obfuscates existing accounts by returning a user with no identity.
  if (data.user && (data.user.identities?.length ?? 0) === 0) {
    return {
      message:
        "If that email can create an account, we've sent a confirmation link. Try logging in instead.",
    };
  }

  if (!data.session) {
    return {
      success: true,
      message:
        "Check your inbox to confirm your email address. Then log in to finish setting up your booking page.",
    };
  }

  redirect("/app/onboarding");
}

export async function loginAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!supabaseConfigured) return notConfigured();

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Email or password is incorrect." };
  }

  redirect(safeNextPath(formData.get("next")?.toString()));
}

export async function logoutAction() {
  if (supabaseConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}

const emailOnlySchema = z.object({
  email: z.string().trim().pipe(z.email({ error: "Enter a valid email address." })),
});

export async function forgotPasswordAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!supabaseConfigured) return notConfigured();

  const parsed = emailOnlySchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return {
      error: "Enter a valid email address.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${await baseUrl()}/auth/callback?next=/reset-password`,
  });

  // Always report success so the form cannot be used to discover accounts.
  return {
    success: true,
    message:
      "If an account exists for that email, we've sent a password reset link.",
  };
}

export async function updatePasswordAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!supabaseConfigured) return notConfigured();

  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return {
      error:
        "We couldn't update your password. The reset link may have expired — request a new one.",
    };
  }

  redirect("/app");
}
