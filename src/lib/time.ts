import { DateTime } from "luxon";

import { BOOKING_HORIZON_DAYS, DAY_NAMES, FALLBACK_TIMEZONES } from "@/lib/constants";
import type { BookingDate, TimeSlot } from "@/lib/types";

export function isValidTimezone(timezone: string) {
  if (!timezone) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone }).format();
    return true;
  } catch {
    return false;
  }
}

export function getTimezones() {
  try {
    if (typeof Intl.supportedValuesOf === "function") {
      const zones = Intl.supportedValuesOf("timeZone");
      if (zones.length > 0) return zones;
    }
  } catch {
    // fall through to the curated list
  }
  return [...FALLBACK_TIMEZONES];
}

function toZoned(value: string | Date, timezone: string) {
  const dt =
    typeof value === "string"
      ? DateTime.fromISO(value, { zone: "utc" })
      : DateTime.fromJSDate(value, { zone: "utc" });
  return dt.setZone(timezone);
}

export function formatDateLong(value: string | Date, timezone: string) {
  const dt = toZoned(value, timezone);
  return dt.isValid ? dt.toFormat("cccc, LLLL d, yyyy") : "—";
}

export function formatDateShort(value: string | Date, timezone: string) {
  const dt = toZoned(value, timezone);
  return dt.isValid ? dt.toFormat("LLL d, yyyy") : "—";
}

export function formatTime(value: string | Date, timezone: string) {
  const dt = toZoned(value, timezone);
  return dt.isValid ? dt.toFormat("h:mm a") : "—";
}

export function formatTimeRange(
  start: string | Date,
  end: string | Date,
  timezone: string,
) {
  return `${formatTime(start, timezone)} – ${formatTime(end, timezone)}`;
}

export function formatDateTime(value: string | Date, timezone: string) {
  const dt = toZoned(value, timezone);
  return dt.isValid ? dt.toFormat("ccc, LLL d, yyyy · h:mm a") : "—";
}

export function formatRelativeDay(value: string | Date, timezone: string) {
  const dt = toZoned(value, timezone).startOf("day");
  const today = DateTime.now().setZone(timezone).startOf("day");
  const diff = Math.round(dt.diff(today, "days").days);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  return dt.toFormat("ccc, LLL d");
}

export function todayISO(timezone: string) {
  return DateTime.now().setZone(timezone).toISODate() ?? "";
}

export function nowISO() {
  return new Date().toISOString();
}

export function zonedDayRange(dateISO: string, timezone: string) {
  const day = DateTime.fromISO(dateISO, { zone: timezone }).startOf("day");
  return {
    start: day.toUTC().toISO(),
    end: day.plus({ days: 1 }).toUTC().toISO(),
  };
}

/** Convert a local date + "HH:mm(:ss)" wall time in a timezone to a UTC instant. */
export function localWallTimeToUtc(
  dateISO: string,
  time: string,
  timezone: string,
) {
  const normalized = time.length === 5 ? `${time}:00` : time;
  return DateTime.fromISO(`${dateISO}T${normalized}`, { zone: timezone });
}

/** Weeks run Sunday -> Saturday to match `business_hours.day_of_week`. */
export function dayOfWeek(dateISO: string) {
  const dt = DateTime.fromISO(dateISO)
    .setZone("utc", { keepLocalTime: true })
    .startOf("day");
  return dt.weekday % 7;
}

export function listBookingDates(
  timezone: string,
  openDays: Set<number>,
  horizonDays = BOOKING_HORIZON_DAYS,
) {
  const dates: BookingDate[] = [];
  const today = DateTime.now().setZone(timezone).startOf("day");

  for (let i = 0; i < horizonDays; i += 1) {
    const day = today.plus({ days: i });
    if (!openDays.has(day.weekday % 7)) continue;
    dates.push({
      iso: day.toISODate() ?? "",
      weekday: day.toFormat("ccc"),
      day: day.toFormat("dd"),
      month: day.toFormat("LLL"),
      isToday: i === 0,
    });
  }

  return dates;
}

export function dayName(dayOfWeek: number) {
  return DAY_NAMES[dayOfWeek] ?? "";
}

export function to12Hour(time: string) {
  const [hourString, minuteString] = time.split(":");
  const hour = Number(hourString);
  if (Number.isNaN(hour)) return time;
  const suffix = hour >= 12 ? "PM" : "AM";
  const normalized = hour % 12 === 0 ? 12 : hour % 12;
  return `${normalized}:${minuteString ?? "00"} ${suffix}`;
}

export type SlotParams = {
  dateISO: string;
  timezone: string;
  openingTime: string;
  closingTime: string;
  durationMinutes: number;
  slotIntervalMinutes: number;
  bookedRanges: { start: string; end: string }[];
  minimumNoticeMinutes: number;
  now?: Date;
};

export function generateSlots({
  dateISO,
  timezone,
  openingTime,
  closingTime,
  durationMinutes,
  slotIntervalMinutes,
  bookedRanges,
  minimumNoticeMinutes,
  now = new Date(),
}: SlotParams): TimeSlot[] {
  const opening = localWallTimeToUtc(dateISO, openingTime, timezone);
  const closing = localWallTimeToUtc(dateISO, closingTime, timezone);

  if (!opening.isValid || !closing.isValid) return [];
  if (closing <= opening) return [];

  const earliest = DateTime.fromJSDate(now)
    .plus({ minutes: minimumNoticeMinutes })
    .toUTC();
  const latestStart = closing.minus({ minutes: durationMinutes });
  const duration = { minutes: durationMinutes };
  const step = { minutes: slotIntervalMinutes };

  const ranges = bookedRanges
    .map((range) => {
      const start = DateTime.fromISO(range.start, { zone: "utc" });
      const end = DateTime.fromISO(range.end, { zone: "utc" });
      return { start, end };
    })
    .filter((range) => range.start.isValid && range.end.isValid);

  const slots: TimeSlot[] = [];
  let cursor = opening;

  while (cursor <= latestStart) {
    const slotEnd = cursor.plus(duration);
    const isBeforeNotice = cursor < earliest;
    const overlaps = ranges.some(
      (range) => cursor < range.end && slotEnd > range.start,
    );

    if (!isBeforeNotice && !overlaps) {
      slots.push({
        start: cursor.toUTC().toISO({ suppressMilliseconds: true }) ?? "",
        end: slotEnd.toUTC().toISO({ suppressMilliseconds: true }) ?? "",
        label: cursor.setZone(timezone).toFormat("h:mm a"),
      });
    }

    cursor = cursor.plus(step);
  }

  return slots;
}

/**
 * Verify a requested appointment interval fits inside the business opening
 * hours for that local weekday. Used again at booking time on the server.
 */
export function intervalFitsBusinessHours(params: {
  start: string;
  end: string;
  timezone: string;
  openingTime: string;
  closingTime: string;
}) {
  const { start, end, timezone, openingTime, closingTime } = params;
  const startDt = DateTime.fromISO(start, { zone: "utc" }).setZone(timezone);
  if (!startDt.isValid) return { ok: false, reason: "INVALID_TIME" as const };

  const dateISO = startDt.toISODate();
  if (!dateISO) return { ok: false, reason: "INVALID_TIME" as const };

  const opening = localWallTimeToUtc(dateISO, openingTime, timezone);
  const closing = localWallTimeToUtc(dateISO, closingTime, timezone);
  const endDt = DateTime.fromISO(end, { zone: "utc" });

  if (!opening.isValid || !closing.isValid || !endDt.isValid) {
    return { ok: false, reason: "INVALID_TIME" as const };
  }

  if (startDt.toUTC() < opening.toUTC() || endDt > closing.toUTC()) {
    return { ok: false, reason: "OUTSIDE_HOURS" as const };
  }

  return { ok: true as const, dateISO };
}

export function isWithinBookingHorizon(
  startISO: string,
  timezone: string,
  horizonDays = BOOKING_HORIZON_DAYS,
) {
  const start = DateTime.fromISO(startISO, { zone: "utc" }).setZone(timezone);
  const today = DateTime.now().setZone(timezone).startOf("day");
  const lastDay = today.plus({ days: horizonDays - 1 }).endOf("day");
  return start >= today && start <= lastDay;
}
