import "server-only";

import { supabaseConfigured } from "@/lib/env";

/**
 * Server-only environment. Importing this module from a client component will
 * fail the build, which keeps the service role key out of browser bundles.
 */
export const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

export const serverSupabaseConfigured =
  supabaseConfigured && Boolean(supabaseServiceRoleKey);

export const setupMissing = [
  !supabaseConfigured && "NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY",
  !supabaseServiceRoleKey && "SUPABASE_SERVICE_ROLE_KEY",
].filter(Boolean) as string[];
