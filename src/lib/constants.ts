export const APP_NAME = "Bookora";

/** Documented MVP defaults (see PRD section 20). */
export const DEFAULT_TIMEZONE = "Africa/Kampala";
export const DEFAULT_CURRENCY = "UGX";
export const SLOT_INTERVAL_MINUTES = 15;
export const BOOKING_HORIZON_DAYS = 30;
export const MIN_NOTICE_MINUTES = 15;
export const MAX_SERVICE_DURATION_MINUTES = 720;

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const DAY_NAMES_SHORT = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const;

export const BUSINESS_CATEGORIES = [
  "Salon",
  "Barber shop",
  "Consultant",
  "Beauty professional",
  "Wellness",
  "Other",
] as const;

export const CURRENCIES = [
  { code: "UGX", label: "UGX — Ugandan shilling" },
  { code: "KES", label: "KES — Kenyan shilling" },
  { code: "TZS", label: "TZS — Tanzanian shilling" },
  { code: "USD", label: "USD — US dollar" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "GBP", label: "GBP — Pound sterling" },
  { code: "ZAR", label: "ZAR — South African rand" },
  { code: "NGN", label: "NGN — Nigerian naira" },
] as const;

export const FALLBACK_TIMEZONES = [
  "Africa/Kampala",
  "Africa/Nairobi",
  "Africa/Dar_es_Salaam",
  "Africa/Kigali",
  "Africa/Lagos",
  "Africa/Accra",
  "Africa/Johannesburg",
  "Africa/Cairo",
  "Europe/London",
  "Europe/Paris",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Australia/Sydney",
  "UTC",
] as const;

export const APPOINTMENT_STATUSES = [
  "confirmed",
  "cancelled",
  "completed",
] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};
