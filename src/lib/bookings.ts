import "server-only";

import { DateTime } from "luxon";

import {
  BOOKING_HORIZON_DAYS,
  DAY_NAMES,
  MIN_NOTICE_MINUTES,
  SLOT_INTERVAL_MINUTES,
} from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  generateSlots,
  intervalFitsBusinessHours,
  isWithinBookingHorizon,
  listBookingDates,
  zonedDayRange,
} from "@/lib/time";
import type {
  BookingDate,
  PublicBusiness,
  PublicService,
  TimeSlot,
} from "@/lib/types";
import type { BookingRequestInput } from "@/lib/validation";

const PUBLIC_BUSINESS_COLUMNS =
  "id, name, slug, category, description, phone, email, address, timezone, currency, is_published";

const PUBLIC_SERVICE_COLUMNS =
  "id, name, description, duration_minutes, price, currency";

export type PublicBookingPage = {
  business: PublicBusiness;
  services: PublicService[];
  bookingDates: BookingDate[];
  openDays: number[];
};

export async function getBusinessBySlug(
  slug: string,
): Promise<PublicBusiness | null> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("businesses")
    .select(PUBLIC_BUSINESS_COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  return data as PublicBusiness | null;
}

export async function getPublicBookingPage(
  slug: string,
): Promise<PublicBookingPage | null> {
  const business = await getBusinessBySlug(slug);
  if (!business) return null;

  const supabase = createAdminClient();
  const [{ data: services }, { data: hours }] = await Promise.all([
    supabase
      .from("services")
      .select(PUBLIC_SERVICE_COLUMNS)
      .eq("business_id", business.id)
      .eq("is_active", true)
      .order("created_at", { ascending: true }),
    supabase
      .from("business_hours")
      .select("day_of_week, is_closed")
      .eq("business_id", business.id),
  ]);

  const openDays = (hours ?? [])
    .filter((hour) => !hour.is_closed)
    .map((hour) => hour.day_of_week);

  return {
    business,
    services: (services ?? []) as PublicService[],
    openDays,
    bookingDates: listBookingDates(business.timezone, new Set(openDays)),
  };
}

export type AvailabilitySuccess = {
  ok: true;
  date: string;
  timezone: string;
  closed: boolean;
  slots: TimeSlot[];
};

export type AvailabilityFailure = {
  ok: false;
  code: string;
  message: string;
  status: number;
};

export async function getAvailability(params: {
  slug: string;
  serviceId: string;
  date: string;
}): Promise<AvailabilitySuccess | AvailabilityFailure> {
  const { slug, serviceId, date } = params;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !DateTime.fromISO(date).isValid) {
    return {
      ok: false,
      code: "INVALID_DATE",
      message: "Choose a valid date.",
      status: 400,
    };
  }

  const business = await getBusinessBySlug(slug);
  if (!business || !business.is_published) {
    return {
      ok: false,
      code: "BUSINESS_NOT_FOUND",
      message: "This booking page is not available.",
      status: 404,
    };
  }

  const supabase = createAdminClient();
  const { data: service } = await supabase
    .from("services")
    .select(PUBLIC_SERVICE_COLUMNS)
    .eq("id", serviceId)
    .eq("business_id", business.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!service) {
    return {
      ok: false,
      code: "SERVICE_NOT_AVAILABLE",
      message: "That service is no longer available.",
      status: 404,
    };
  }

  const requestedDay = DateTime.fromISO(date, { zone: business.timezone }).startOf(
    "day",
  );
  const today = DateTime.now().setZone(business.timezone).startOf("day");
  const lastDay = today.plus({ days: BOOKING_HORIZON_DAYS - 1 });

  if (!requestedDay.isValid || requestedDay < today || requestedDay > lastDay) {
    return {
      ok: false,
      code: "DATE_OUT_OF_RANGE",
      message: "Choose a date within the next 30 days.",
      status: 400,
    };
  }

  const dayOfWeek = requestedDay.weekday % 7;
  const { data: hour } = await supabase
    .from("business_hours")
    .select("opening_time, closing_time, is_closed")
    .eq("business_id", business.id)
    .eq("day_of_week", dayOfWeek)
    .maybeSingle();

  if (!hour || hour.is_closed) {
    return {
      ok: true,
      date,
      timezone: business.timezone,
      closed: true,
      slots: [],
    };
  }

  const range = zonedDayRange(date, business.timezone);
  const { data: booked } = await supabase
    .from("appointments")
    .select("start_time, end_time")
    .eq("business_id", business.id)
    .eq("status", "confirmed")
    .lt("start_time", range.end)
    .gt("end_time", range.start);

  const slots = generateSlots({
    dateISO: date,
    timezone: business.timezone,
    openingTime: hour.opening_time,
    closingTime: hour.closing_time,
    durationMinutes: service.duration_minutes,
    slotIntervalMinutes: SLOT_INTERVAL_MINUTES,
    bookedRanges: (booked ?? []).map((range) => ({
      start: range.start_time,
      end: range.end_time,
    })),
    minimumNoticeMinutes: MIN_NOTICE_MINUTES,
  });

  return {
    ok: true,
    date,
    timezone: business.timezone,
    closed: false,
    slots,
  };
}

export type CreateBookingResult =
  | { ok: true; token: string; appointmentId: string }
  | { ok: false; code: string; message: string; status: number };

export async function createBooking(
  input: BookingRequestInput,
): Promise<CreateBookingResult> {
  const business = await getBusinessBySlug(input.slug);
  if (!business || !business.is_published) {
    return {
      ok: false,
      code: "BUSINESS_NOT_FOUND",
      message: "This booking page is not available.",
      status: 404,
    };
  }

  const supabase = createAdminClient();
  const { data: service } = await supabase
    .from("services")
    .select(PUBLIC_SERVICE_COLUMNS)
    .eq("id", input.serviceId)
    .eq("business_id", business.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!service) {
    return {
      ok: false,
      code: "SERVICE_NOT_AVAILABLE",
      message: "That service is no longer available.",
      status: 404,
    };
  }

  const start = DateTime.fromISO(input.start, { zone: "utc" });
  if (!start.isValid) {
    return {
      ok: false,
      code: "INVALID_TIME",
      message: "Choose a valid time.",
      status: 400,
    };
  }

  const earliest = DateTime.now().plus({ minutes: MIN_NOTICE_MINUTES });
  if (start <= earliest) {
    return {
      ok: false,
      code: "SLOT_IN_PAST",
      message: "That time has already passed. Choose another time.",
      status: 409,
    };
  }

  if (!isWithinBookingHorizon(input.start, business.timezone)) {
    return {
      ok: false,
      code: "DATE_OUT_OF_RANGE",
      message: "Choose a time within the next 30 days.",
      status: 400,
    };
  }

  const end = start.plus({ minutes: service.duration_minutes });
  const localDay = start.setZone(business.timezone);
  const dayOfWeek = localDay.weekday % 7;

  const { data: hour } = await supabase
    .from("business_hours")
    .select("opening_time, closing_time, is_closed")
    .eq("business_id", business.id)
    .eq("day_of_week", dayOfWeek)
    .maybeSingle();

  if (!hour || hour.is_closed) {
    return {
      ok: false,
      code: "OUTSIDE_HOURS",
      message: "The business is closed at that time. Choose another time.",
      status: 409,
    };
  }

  const hoursCheck = intervalFitsBusinessHours({
    start: start.toUTC().toISO() ?? "",
    end: end.toUTC().toISO() ?? "",
    timezone: business.timezone,
    openingTime: hour.opening_time,
    closingTime: hour.closing_time,
  });

  if (!hoursCheck.ok) {
    return {
      ok: false,
      code: "OUTSIDE_HOURS",
      message: `That time is outside opening hours (${DAY_NAMES[dayOfWeek]}). Choose another time.`,
      status: 409,
    };
  }

  const { data, error } = await supabase.rpc("create_booking", {
    p_business_id: business.id,
    p_service_id: service.id,
    p_start_time: start.toUTC().toISO() ?? "",
    p_customer_name: input.name,
    p_customer_email: input.email,
    p_customer_phone: input.phone,
    p_customer_note: input.note || null,
  });

  if (error) {
    if (error.message.includes("SLOT_UNAVAILABLE")) {
      return {
        ok: false,
        code: "SLOT_UNAVAILABLE",
        message:
          "That time was just booked by someone else. Please choose another time.",
        status: 409,
      };
    }
    if (error.message.includes("SERVICE_NOT_AVAILABLE")) {
      return {
        ok: false,
        code: "SERVICE_NOT_AVAILABLE",
        message: "That service is no longer available.",
        status: 409,
      };
    }
    if (error.message.includes("BUSINESS_NOT_PUBLISHED")) {
      return {
        ok: false,
        code: "BUSINESS_NOT_FOUND",
        message: "This booking page is not available.",
        status: 404,
      };
    }
    console.error("create_booking failed", error.message);
    return {
      ok: false,
      code: "BOOKING_FAILED",
      message: "We could not complete your booking. Please try again.",
      status: 500,
    };
  }

  const created = Array.isArray(data) ? data[0] : data;
  if (!created) {
    return {
      ok: false,
      code: "BOOKING_FAILED",
      message: "We could not complete your booking. Please try again.",
      status: 500,
    };
  }

  return {
    ok: true,
    token: created.confirmation_token,
    appointmentId: created.appointment_id,
  };
}

export type PublicAppointment = {
  id: string;
  start_time: string;
  end_time: string;
  status: "confirmed" | "cancelled" | "completed";
  service_name_snapshot: string;
  duration_minutes_snapshot: number;
  price_snapshot: number;
  currency_snapshot: string;
  customer_note: string | null;
  created_at: string;
  customers: { name: string } | null;
  businesses: {
    name: string;
    slug: string;
    timezone: string;
    address: string;
    phone: string;
  } | null;
};

export async function getAppointmentByToken(
  token: string,
): Promise<PublicAppointment | null> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token)) {
    return null;
  }

  const supabase = createAdminClient();
  const { data } = await supabase
    .from("appointments")
    .select(
      "id, start_time, end_time, status, service_name_snapshot, duration_minutes_snapshot, price_snapshot, currency_snapshot, customer_note, created_at, customers(name), businesses(name, slug, timezone, address, phone)",
    )
    .eq("public_confirmation_token", token)
    .maybeSingle();

  return (data as unknown as PublicAppointment) ?? null;
}
