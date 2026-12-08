import "server-only";

import type { createClient } from "@/lib/supabase/server";
import { todayISO, zonedDayRange } from "@/lib/time";
import type {
  AppointmentFilter,
  AppointmentStatus,
  AppointmentWithCustomer,
  Business,
} from "@/lib/types";

type Client = Awaited<ReturnType<typeof createClient>>;

const WITH_CUSTOMER = "*, customers(name, email, phone)";

export async function getDashboardData(
  supabase: Client,
  business: Business,
) {
  const now = new Date().toISOString();
  const today = zonedDayRange(todayISO(business.timezone), business.timezone);

  const [upcoming, todayCount, completed, next, activeServices, openDays] =
    await Promise.all([
      supabase
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .eq("status", "confirmed")
        .gte("start_time", now),
      supabase
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .eq("status", "confirmed")
        .gte("start_time", today.start ?? now)
        .lt("start_time", today.end ?? now),
      supabase
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .eq("status", "completed"),
      supabase
        .from("appointments")
        .select(WITH_CUSTOMER)
        .eq("business_id", business.id)
        .eq("status", "confirmed")
        .gte("start_time", now)
        .order("start_time", { ascending: true })
        .limit(5),
      supabase
        .from("services")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .eq("is_active", true),
      supabase
        .from("business_hours")
        .select("id", { count: "exact", head: true })
        .eq("business_id", business.id)
        .eq("is_closed", false),
    ]);

  return {
    upcomingCount: upcoming.count ?? 0,
    todayCount: todayCount.count ?? 0,
    completedCount: completed.count ?? 0,
    nextAppointments: (next.data ?? []) as unknown as AppointmentWithCustomer[],
    activeServiceCount: activeServices.count ?? 0,
    openDayCount: openDays.count ?? 0,
  };
}

export async function getAppointments(
  supabase: Client,
  business: Business,
  filter: AppointmentFilter,
) {
  const now = new Date().toISOString();
  let query = supabase
    .from("appointments")
    .select(WITH_CUSTOMER)
    .eq("business_id", business.id);

  switch (filter) {
    case "upcoming":
      query = query.eq("status", "confirmed").gte("start_time", now);
      break;
    case "past":
      query = query.lt("start_time", now);
      break;
    case "cancelled":
      query = query.eq("status", "cancelled");
      break;
    default:
      break;
  }

  const ascending = filter === "upcoming";
  const { data } = await query
    .order("start_time", { ascending })
    .limit(100);

  return (data ?? []) as unknown as AppointmentWithCustomer[];
}

export async function getAppointmentById(
  supabase: Client,
  business: Business,
  id: string,
) {
  const { data } = await supabase
    .from("appointments")
    .select(WITH_CUSTOMER)
    .eq("business_id", business.id)
    .eq("id", id)
    .maybeSingle();

  return (data as unknown as AppointmentWithCustomer) ?? null;
}

export async function updateAppointmentStatus(
  supabase: Client,
  business: Business,
  id: string,
  status: Extract<AppointmentStatus, "cancelled" | "completed">,
) {
  const { data, error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("business_id", business.id)
    .eq("id", id)
    .eq("status", "confirmed")
    .select("id")
    .maybeSingle();

  if (error) return { ok: false as const, message: error.message };
  if (!data) {
    return {
      ok: false as const,
      message: "This appointment can no longer be updated.",
    };
  }

  return { ok: true as const };
}
