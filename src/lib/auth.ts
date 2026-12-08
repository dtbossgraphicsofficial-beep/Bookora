import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import { supabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Business } from "@/lib/types";

/**
 * Resolve the current auth user once per request. Returns a null supabase
 * client when the project has not been configured yet so pages can render a
 * helpful setup screen instead of crashing.
 */
export const getSessionUser = cache(async () => {
  if (!supabaseConfigured) {
    return { user: null, supabase: null };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { user, supabase };
});

export async function requireUser(nextPath?: string) {
  const { user, supabase } = await getSessionUser();

  if (!supabaseConfigured) {
    redirect("/setup");
  }

  if (!user || !supabase) {
    const target = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
    redirect(`/login${target}`);
  }

  return { user, supabase };
}

export async function getBusinessForUser(
  supabase: NonNullable<Awaited<ReturnType<typeof getSessionUser>>["supabase"]>,
  userId: string,
): Promise<Business | null> {
  const { data } = await supabase
    .from("businesses")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  return data;
}

export async function requireBusiness(nextPath?: string) {
  const { user, supabase } = await requireUser(nextPath);
  const business = await getBusinessForUser(supabase, user.id);

  if (!business) {
    redirect("/app/onboarding");
  }

  return { user, supabase, business };
}
