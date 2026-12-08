import "server-only";

import { createClient } from "@supabase/supabase-js";

import { supabaseUrl } from "@/lib/env";
import { supabaseServiceRoleKey } from "@/lib/env-server";
import type { Database } from "@/lib/types/database";

let cached: ReturnType<typeof buildAdminClient> | null = null;

function buildAdminClient() {
  return createClient<Database>(supabaseUrl, supabaseServiceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/**
 * Server-only Supabase client that bypasses RLS. Used exclusively for the
 * public booking surface, where we must read published businesses, check
 * booked time ranges and call the transactional `create_booking` function.
 *
 * Every query through this client must explicitly scope by business and only
 * select public columns. Never return this client or its key to the browser.
 */
export function createAdminClient() {
  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error("Supabase admin client is not configured. See /setup.");
  }
  if (!cached) cached = buildAdminClient();
  return cached;
}
