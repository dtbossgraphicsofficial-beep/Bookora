-- ===========================================================================
-- Bookora — initial schema
-- Apply with the Supabase CLI (`supabase db push`) or paste into the SQL editor.
-- ===========================================================================

create extension if not exists pgcrypto;
create extension if not exists btree_gist;

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles (application fields for auth.users)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
      split_part(coalesce(new.email, ''), '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- businesses
-- ---------------------------------------------------------------------------
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  slug text not null,
  category text not null default 'Other',
  description text not null default '',
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  timezone text not null default 'Africa/Kampala',
  currency text not null default 'UGX',
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint businesses_name_check check (char_length(btrim(name)) between 2 and 120),
  constraint businesses_slug_check check (slug ~ '^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])$'),
  constraint businesses_currency_check check (currency ~ '^[A-Z]{3}$')
);

create unique index businesses_slug_key on public.businesses (slug);
create index businesses_user_id_idx on public.businesses (user_id);

create trigger businesses_set_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- services
-- ---------------------------------------------------------------------------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  description text not null default '',
  duration_minutes integer not null,
  price numeric(12, 2) not null default 0,
  currency text not null default 'UGX',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_name_check check (char_length(btrim(name)) between 2 and 100),
  constraint services_duration_check check (duration_minutes > 0 and duration_minutes <= 720),
  constraint services_price_check check (price >= 0),
  constraint services_currency_check check (currency ~ '^[A-Z]{3}$')
);

create index services_business_id_idx on public.services (business_id);
create index services_business_active_idx on public.services (business_id, is_active);

create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- business_hours (one interval per weekday; 0 = Sunday ... 6 = Saturday)
-- ---------------------------------------------------------------------------
create table public.business_hours (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  day_of_week smallint not null,
  opening_time time not null default '09:00',
  closing_time time not null default '17:00',
  is_closed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_hours_day_check check (day_of_week between 0 and 6),
  constraint business_hours_times_check check (is_closed or closing_time > opening_time),
  constraint business_hours_unique_day unique (business_id, day_of_week)
);

create index business_hours_business_id_idx on public.business_hours (business_id);

create trigger business_hours_set_updated_at
  before update on public.business_hours
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- customers (business-scoped, no accounts)
-- ---------------------------------------------------------------------------
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index customers_business_id_idx on public.customers (business_id);
create index customers_business_email_idx on public.customers (business_id, lower(email));
create index customers_business_phone_idx on public.customers (business_id, phone);

create trigger customers_set_updated_at
  before update on public.customers
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- appointments
-- ---------------------------------------------------------------------------
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete restrict,
  customer_id uuid not null references public.customers (id) on delete restrict,
  start_time timestamptz not null,
  end_time timestamptz not null,
  status text not null default 'confirmed',
  service_name_snapshot text not null,
  duration_minutes_snapshot integer not null,
  price_snapshot numeric(12, 2) not null,
  currency_snapshot text not null,
  customer_note text,
  public_confirmation_token uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint appointments_time_check check (end_time > start_time),
  constraint appointments_status_check check (status in ('confirmed', 'cancelled', 'completed')),
  constraint appointments_snapshot_check check (duration_minutes_snapshot > 0),
  constraint appointments_token_unique unique (public_confirmation_token)
);

create index appointments_business_start_idx
  on public.appointments (business_id, start_time);
create index appointments_business_status_start_idx
  on public.appointments (business_id, status, start_time);

-- The core double-booking guard. Only confirmed appointments block a slot;
-- cancelled or completed appointments are ignored by the partial constraint.
alter table public.appointments
  add constraint appointments_no_overlap
  exclude using gist (
    business_id with =,
    tstzrange(start_time, end_time, '[)') with &&
  ) where (status = 'confirmed');

create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- Keep service/customer rows from leaking across businesses.
create or replace function public.validate_appointment_relations()
returns trigger
language plpgsql
as $$
declare
  v_service_business uuid;
  v_customer_business uuid;
begin
  select business_id into v_service_business
  from public.services where id = new.service_id;

  if v_service_business is null or v_service_business <> new.business_id then
    raise exception 'APPOINTMENT_SERVICE_MISMATCH' using errcode = 'P0001';
  end if;

  select business_id into v_customer_business
  from public.customers where id = new.customer_id;

  if v_customer_business is null or v_customer_business <> new.business_id then
    raise exception 'APPOINTMENT_CUSTOMER_MISMATCH' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

create trigger appointments_validate_relations
  before insert or update of business_id, service_id, customer_id
  on public.appointments
  for each row execute function public.validate_appointment_relations();

-- ---------------------------------------------------------------------------
-- Transactional booking creation (called server-side with the service role)
-- ---------------------------------------------------------------------------
create or replace function public.create_booking(
  p_business_id uuid,
  p_service_id uuid,
  p_start_time timestamptz,
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_customer_note text default null
)
returns table (
  appointment_id uuid,
  confirmation_token uuid,
  appointment_start timestamptz,
  appointment_end timestamptz,
  appointment_status text
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_business businesses%rowtype;
  v_service services%rowtype;
  v_end timestamptz;
  v_customer_id uuid;
  v_appointment appointments%rowtype;
  v_name text := btrim(coalesce(p_customer_name, ''));
  v_email text := lower(btrim(coalesce(p_customer_email, '')));
  v_phone text := btrim(coalesce(p_customer_phone, ''));
begin
  if p_start_time is null or p_start_time <= now() then
    raise exception 'SLOT_IN_PAST' using errcode = 'P0001';
  end if;

  if v_name = '' or v_email = '' or v_phone = '' then
    raise exception 'INVALID_CUSTOMER' using errcode = 'P0001';
  end if;

  select * into v_business from businesses b where b.id = p_business_id;
  if not found then
    raise exception 'BUSINESS_NOT_FOUND' using errcode = 'P0001';
  end if;
  if not v_business.is_published then
    raise exception 'BUSINESS_NOT_PUBLISHED' using errcode = 'P0001';
  end if;

  select * into v_service
  from services s
  where s.id = p_service_id
    and s.business_id = p_business_id
    and s.is_active;

  if not found then
    raise exception 'SERVICE_NOT_AVAILABLE' using errcode = 'P0001';
  end if;

  v_end := p_start_time + make_interval(mins => v_service.duration_minutes);

  -- Serialize booking attempts per business. The exclusion constraint below
  -- remains the final invariant even if this lock is somehow bypassed.
  perform pg_advisory_xact_lock(hashtextextended(p_business_id::text, 0));

  if exists (
    select 1
    from appointments a
    where a.business_id = p_business_id
      and a.status = 'confirmed'
      and tstzrange(a.start_time, a.end_time, '[)')
          && tstzrange(p_start_time, v_end, '[)')
  ) then
    raise exception 'SLOT_UNAVAILABLE' using errcode = 'P0001';
  end if;

  select c.id into v_customer_id
  from customers c
  where c.business_id = p_business_id
    and (lower(c.email) = v_email or c.phone = v_phone)
  order by c.created_at asc
  limit 1;

  if v_customer_id is null then
    insert into customers (business_id, name, email, phone)
    values (p_business_id, v_name, v_email, v_phone)
    returning id into v_customer_id;
  else
    update customers
    set name = v_name, email = v_email, phone = v_phone
    where id = v_customer_id;
  end if;

  insert into appointments (
    business_id,
    service_id,
    customer_id,
    start_time,
    end_time,
    status,
    service_name_snapshot,
    duration_minutes_snapshot,
    price_snapshot,
    currency_snapshot,
    customer_note
  )
  values (
    p_business_id,
    v_service.id,
    v_customer_id,
    p_start_time,
    v_end,
    'confirmed',
    v_service.name,
    v_service.duration_minutes,
    v_service.price,
    v_service.currency,
    nullif(btrim(coalesce(p_customer_note, '')), '')
  )
  returning * into v_appointment;

  return query
    select
      v_appointment.id,
      v_appointment.public_confirmation_token,
      v_appointment.start_time,
      v_appointment.end_time,
      v_appointment.status::text;
exception
  when exclusion_violation then
    raise exception 'SLOT_UNAVAILABLE' using errcode = 'P0001';
end;
$$;

revoke all on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  to service_role;

-- ---------------------------------------------------------------------------
-- Row Level Security — tenant isolation for the dashboard
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.services enable row level security;
alter table public.business_hours enable row level security;
alter table public.customers enable row level security;
alter table public.appointments enable row level security;

-- profiles
create policy "Owners can read their profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "Owners can insert their profile"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));

create policy "Owners can update their profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- businesses
create policy "Owners can read their businesses"
  on public.businesses for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Owners can create their business"
  on public.businesses for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Owners can update their business"
  on public.businesses for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Owners can delete their business"
  on public.businesses for delete to authenticated
  using (user_id = (select auth.uid()));

-- helper predicate repeated per child table
create policy "Owners can read their services"
  on public.services for select to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = services.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can create services"
  on public.services for insert to authenticated
  with check (
    exists (
      select 1 from public.businesses b
      where b.id = services.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can update services"
  on public.services for update to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = services.business_id
        and b.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.businesses b
      where b.id = services.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can delete services"
  on public.services for delete to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = services.business_id
        and b.user_id = (select auth.uid())
    )
  );

-- business_hours
create policy "Owners can read their hours"
  on public.business_hours for select to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = business_hours.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can create hours"
  on public.business_hours for insert to authenticated
  with check (
    exists (
      select 1 from public.businesses b
      where b.id = business_hours.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can update hours"
  on public.business_hours for update to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = business_hours.business_id
        and b.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.businesses b
      where b.id = business_hours.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can delete hours"
  on public.business_hours for delete to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = business_hours.business_id
        and b.user_id = (select auth.uid())
    )
  );

-- customers
create policy "Owners can read their customers"
  on public.customers for select to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = customers.business_id
        and b.user_id = (select auth.uid())
    )
  );

-- appointments
create policy "Owners can read their appointments"
  on public.appointments for select to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = appointments.business_id
        and b.user_id = (select auth.uid())
    )
  );

create policy "Owners can update their appointments"
  on public.appointments for update to authenticated
  using (
    exists (
      select 1 from public.businesses b
      where b.id = appointments.business_id
        and b.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.businesses b
      where b.id = appointments.business_id
        and b.user_id = (select auth.uid())
    )
  );

-- Appointments are only created through the `create_booking` function, which
-- runs as the function owner and validates the business/service relationship.

-- ---------------------------------------------------------------------------
-- API role privileges
--
-- Supabase normally grants these through default privileges on the `postgres`
-- role. They are stated explicitly so the schema also works when it is applied
-- by a role without those defaults (otherwise PostgREST returns
-- `42501 permission denied for table ...`).
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete on all tables in schema public
  to anon, authenticated, service_role;

grant usage, select on all sequences in schema public
  to anon, authenticated, service_role;

grant execute on all functions in schema public to service_role;

revoke all on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.create_booking(uuid, uuid, timestamptz, text, text, text, text)
  to service_role;

alter default privileges in schema public
  grant select, insert, update, delete on tables
  to anon, authenticated, service_role;

alter default privileges in schema public
  grant usage, select on sequences
  to anon, authenticated, service_role;

alter default privileges in schema public
  grant execute on functions
  to service_role;
