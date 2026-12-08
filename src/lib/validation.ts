import { z } from "zod";

import {
  DEFAULT_CURRENCY,
  MAX_SERVICE_DURATION_MINUTES,
} from "@/lib/constants";
import { isValidTimezone } from "@/lib/time";

const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])$/;

const trimmed = (value: unknown) =>
  typeof value === "string" ? value.trim() : value;

export const requiredEmail = z.preprocess(
  trimmed,
  z.string().min(1, "Email is required.").pipe(z.email({ error: "Enter a valid email address." })),
);

export const optionalEmail = z.preprocess(
  trimmed,
  z
    .string()
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Enter a valid email address.",
    ),
);

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use 72 characters or fewer.");

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: requiredEmail,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: requiredEmail,
  password: z.string().min(1, "Enter your password."),
});

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const businessProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your business name.")
    .max(120, "Use 120 characters or fewer."),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      SLUG_REGEX,
      "Use lowercase letters, numbers and hyphens (2–60 characters).",
    ),
  category: z.string().trim().max(60),
  description: z.string().trim().max(1200, "Use 1200 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(30, "Use 30 characters or fewer.")
    .refine(
      (value) => value === "" || /^[+0-9()\-\s]{7,30}$/.test(value),
      "Enter a valid phone number.",
    ),
  email: optionalEmail,
  address: z.string().trim().max(300, "Use 300 characters or fewer."),
  timezone: z
    .string()
    .trim()
    .refine(isValidTimezone, "Choose a valid timezone."),
  currency: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{3}$/, "Use a 3-letter currency code."),
});

export const serviceFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter a service name.")
    .max(100, "Use 100 characters or fewer."),
  description: z.string().trim().max(500, "Use 500 characters or fewer."),
  duration_minutes: z.coerce
    .number({ error: "Enter a duration in minutes." })
    .int("Use whole minutes.")
    .min(5, "Use at least 5 minutes.")
    .max(
      MAX_SERVICE_DURATION_MINUTES,
      `Use ${MAX_SERVICE_DURATION_MINUTES} minutes or fewer.`,
    ),
  price: z.coerce
    .number({ error: "Enter a price." })
    .min(0, "Price cannot be negative.")
    .max(99_999_999, "Price is too large."),
  currency: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{3}$/, "Use a 3-letter currency code.")
    .default(DEFAULT_CURRENCY),
});

const timeOfDaySchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a time like 09:00.");

export const businessHoursSchema = z
  .array(
    z.object({
      day_of_week: z.number().int().min(0).max(6),
      is_closed: z.boolean(),
      opening_time: timeOfDaySchema,
      closing_time: timeOfDaySchema,
    }),
  )
  .length(7)
  .superRefine((hours, ctx) => {
    hours.forEach((hour, index) => {
      if (hour.is_closed) return;
      if (hour.closing_time <= hour.opening_time) {
        ctx.addIssue({
          code: "custom",
          path: [index, "closing_time"],
          message: "Closing time must be after opening time.",
        });
      }
    });
  });

export const bookingRequestSchema = z.object({
  slug: z.string().trim().min(1).max(80),
  serviceId: z.uuid({ error: "Choose a valid service." }),
  start: z
    .string()
    .trim()
    .refine((value) => !Number.isNaN(Date.parse(value)), "Choose a valid time."),
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Use 80 characters or fewer."),
  email: requiredEmail,
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number.")
    .max(25, "Use 25 characters or fewer.")
    .refine(
      (value) => /^[+0-9()\-\s]{7,25}$/.test(value),
      "Enter a valid phone number.",
    ),
  note: z.string().trim().max(500, "Use 500 characters or fewer.").optional().default(""),
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export const availabilityQuerySchema = z.object({
  slug: z.string().trim().min(1).max(80),
  serviceId: z.uuid({ error: "Choose a valid service." }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date."),
});

export function fieldErrors(error: z.ZodError) {
  const flat = error.flatten();
  return flat.fieldErrors as Record<string, string[] | undefined>;
}
