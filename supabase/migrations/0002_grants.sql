-- ---------------------------------------------------------------------------
-- 0002: API role privileges
--
-- Supabase normally grants table privileges to the API roles automatically via
-- default privileges on the `postgres` role. If the schema was applied by a
-- role without those defaults, every PostgREST request fails with
-- `42501 permission denied for table ...` even when using the service role.
--
-- This migration is idempotent: it can be run on an existing database.
-- Row Level Security still restricts what `anon` and `authenticated` can do;
-- `service_role` bypasses RLS and is only used server-side.
-- ---------------------------------------------------------------------------

grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete on all tables in schema public
  to anon, authenticated, service_role;

grant usage, select on all sequences in schema public
  to anon, authenticated, service_role;

grant execute on all functions in schema public to service_role;

-- Booking creation is server-only. Never expose it through the public API.
revoke all on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  to service_role;

-- Future tables/sequences created in this schema by the same role.
alter default privileges in schema public
  grant select, insert, update, delete on tables
  to anon, authenticated, service_role;

alter default privileges in schema public
  grant usage, select on sequences
  to anon, authenticated, service_role;

alter default privileges in schema public
  grant execute on functions
  to service_role;
