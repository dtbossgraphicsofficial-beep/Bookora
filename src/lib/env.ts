/**
 * Public environment values. Only `NEXT_PUBLIC_*` values belong in this file
 * because it can be imported from client components.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@bookora.app";

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const defaultSiteUrl = siteUrl || "http://localhost:3005";
