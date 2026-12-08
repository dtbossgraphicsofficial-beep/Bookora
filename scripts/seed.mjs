// Seeds a demo business, services, opening hours and appointments.
//
// Usage:
//   1. Add Supabase credentials to .env.local
//   2. Apply supabase/migrations/0001_init.sql
//   3. npm run seed
//
// The script is idempotent: it reuses an existing demo business (matched by
// slug) and replaces its services, hours and appointments.

import { createClient } from "@supabase/supabase-js";
import { DateTime } from "luxon";

try {
  process.loadEnvFile(".env.local");
} catch {
  // .env.local is optional when variables are already exported.
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!url || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Add them to .env.local.",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const OWNER_EMAIL = process.env.SEED_OWNER_EMAIL?.trim() || "owner@bookora.test";
const OWNER_PASSWORD =
  process.env.SEED_OWNER_PASSWORD?.trim() || "bookora-demo-1234";
const OWNER_NAME = "Amina Nakato";
const BUSINESS_SLUG = "kampala-cuts";
const TIMEZONE = "Africa/Kampala";
const CURRENCY = "UGX";

async function findUserByEmail(email) {
  for (let page = 1; page <= 20; page += 1) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage: 200,
    });
    if (error) throw error;
    const match = data.users.find(
      (user) => user.email?.toLowerCase() === email.toLowerCase(),
    );
    if (match) return match;
    if (data.users.length < 200) return null;
  }
  return null;
}

async function ensureOwner() {
  const existing = await findUserByEmail(OWNER_EMAIL);
  if (existing) return existing;

  const { data, error } = await supabase.auth.admin.createUser({
    email: OWNER_EMAIL,
    password: OWNER_PASSWORD,
    email_confirm: true,
    user_metadata: { name: OWNER_NAME },
  });

  if (error) throw error;
  return data.user;
}

function atLocal(dayOffset, hour, minute = 0) {
  return DateTime.now()
    .setZone(TIMEZONE)
    .plus({ days: dayOffset })
    .set({ hour, minute, second: 0, millisecond: 0 });
}

async function main() {
  const { data: existingBusiness, error: businessLookupError } = await supabase
    .from("businesses")
    .select("id, user_id")
    .eq("slug", BUSINESS_SLUG)
    .maybeSingle();

  if (businessLookupError) throw businessLookupError;

  let ownerId = existingBusiness?.user_id;

  if (!ownerId) {
    const owner = await ensureOwner();
    if (!owner) throw new Error("Could not create or find the demo owner.");
    ownerId = owner.id;
  }

  const profileFields = {
    name: OWNER_NAME,
  };

  const { error: profileError } = await supabase
    .from("profiles")
    .upsert({ id: ownerId, ...profileFields }, { onConflict: "id" });
  if (profileError) throw profileError;

  const businessFields = {
    user_id: ownerId,
    name: "Kampala Cuts",
    slug: BUSINESS_SLUG,
    category: "Barber shop",
    description:
      "Precision cuts, beard trims and a relaxed chair in the heart of Kampala. Walk-ins welcome when there is space.",
    phone: "+256 700 123 456",
    email: "hello@kampalacuts.test",
    address: "Kampala, Uganda",
    timezone: TIMEZONE,
    currency: CURRENCY,
    is_published: true,
  };

  let businessId = existingBusiness?.id;

  if (businessId) {
    const { error } = await supabase
      .from("businesses")
      .update(businessFields)
      .eq("id", businessId);
    if (error) throw error;
  } else {
    const { data, error } = await supabase
      .from("businesses")
      .insert(businessFields)
      .select("id")
      .single();
    if (error) throw error;
    businessId = data.id;
  }

  // Clear demo children so the script can be run repeatedly.
  await supabase.from("appointments").delete().eq("business_id", businessId);
  await supabase.from("customers").delete().eq("business_id", businessId);
  await supabase.from("services").delete().eq("business_id", businessId);
  await supabase.from("business_hours").delete().eq("business_id", businessId);

  const { data: services, error: servicesError } = await supabase
    .from("services")
    .insert([
      {
        business_id: businessId,
        name: "Signature haircut",
        description: "Consultation, precision cut, wash and finish.",
        duration_minutes: 45,
        price: 30000,
        currency: CURRENCY,
        is_active: true,
      },
      {
        business_id: businessId,
        name: "Beard trim",
        description: "Shape, trim and hot towel finish.",
        duration_minutes: 20,
        price: 15000,
        currency: CURRENCY,
        is_active: true,
      },
      {
        business_id: businessId,
        name: "Cut + beard",
        description: "The full appointment: haircut and beard trim.",
        duration_minutes: 60,
        price: 40000,
        currency: CURRENCY,
        is_active: true,
      },
    ])
    .select("id, name, duration_minutes, price, currency");

  if (servicesError) throw servicesError;

  const hoursError = (
    await supabase.from("business_hours").insert(
      Array.from({ length: 7 }, (_, day) => ({
        business_id: businessId,
        day_of_week: day,
        is_closed: day === 0,
        opening_time: day === 6 ? "10:00" : "09:00",
        closing_time: day === 6 ? "14:00" : "18:00",
      })),
    )
  ).error;

  if (hoursError) throw hoursError;

  const { data: customers, error: customersError } = await supabase
    .from("customers")
    .insert([
      {
        business_id: businessId,
        name: "Brian Okello",
        email: "brian@example.com",
        phone: "+256 701 222 333",
      },
      {
        business_id: businessId,
        name: "Grace Atim",
        email: "grace@example.com",
        phone: "+256 772 444 555",
      },
      {
        business_id: businessId,
        name: "Peter Ssemakula",
        email: "peter@example.com",
        phone: "+256 752 666 777",
      },
    ])
    .select("id, name");

  if (customersError) throw customersError;

  const haircut = services.find((service) => service.name === "Signature haircut");
  const beard = services.find((service) => service.name === "Beard trim");
  const combo = services.find((service) => service.name === "Cut + beard");

  const tomorrowMorning = atLocal(1, 10, 0);
  const tomorrowAfternoon = atLocal(1, 14, 30);
  const yesterday = atLocal(-1, 11, 0);

  const appointments = [
    {
      business_id: businessId,
      service_id: haircut.id,
      customer_id: customers[0].id,
      start_time: tomorrowMorning.toUTC().toISO(),
      end_time: tomorrowMorning
        .plus({ minutes: haircut.duration_minutes })
        .toUTC()
        .toISO(),
      status: "confirmed",
      service_name_snapshot: haircut.name,
      duration_minutes_snapshot: haircut.duration_minutes,
      price_snapshot: haircut.price,
      currency_snapshot: haircut.currency,
      customer_note: "First visit — please leave a little extra time.",
    },
    {
      business_id: businessId,
      service_id: beard.id,
      customer_id: customers[1].id,
      start_time: tomorrowAfternoon.toUTC().toISO(),
      end_time: tomorrowAfternoon
        .plus({ minutes: beard.duration_minutes })
        .toUTC()
        .toISO(),
      status: "confirmed",
      service_name_snapshot: beard.name,
      duration_minutes_snapshot: beard.duration_minutes,
      price_snapshot: beard.price,
      currency_snapshot: beard.currency,
      customer_note: null,
    },
    {
      business_id: businessId,
      service_id: combo.id,
      customer_id: customers[2].id,
      start_time: yesterday.toUTC().toISO(),
      end_time: yesterday.plus({ minutes: combo.duration_minutes }).toUTC().toISO(),
      status: "completed",
      service_name_snapshot: combo.name,
      duration_minutes_snapshot: combo.duration_minutes,
      price_snapshot: combo.price,
      currency_snapshot: combo.currency,
      customer_note: null,
    },
  ];

  const { error: appointmentsError } = await supabase
    .from("appointments")
    .insert(appointments);

  if (appointmentsError) throw appointmentsError;

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    "http://localhost:3005";

  console.log("\nSeed complete.\n");
  console.log(`  Owner login:   ${OWNER_EMAIL}`);
  console.log(`  Password:      ${OWNER_PASSWORD}`);
  console.log(`  Dashboard:     ${siteUrl}/login`);
  console.log(`  Booking page:  ${siteUrl}/book/${BUSINESS_SLUG}`);
  console.log(
    `\n  Services:      ${services.length} · Appointments: ${appointments.length}\n`,
  );
}

main().catch((error) => {
  console.error("\nSeed failed:", error.message ?? error);
  process.exit(1);
});
