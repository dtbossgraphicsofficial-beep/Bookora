import { NextResponse, type NextRequest } from "next/server";

import { createBooking } from "@/lib/bookings";
import { serverSupabaseConfigured } from "@/lib/env-server";
import { bookingRequestSchema } from "@/lib/validation";
import { clientIpFromHeaders, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!serverSupabaseConfigured) {
    return NextResponse.json(
      {
        ok: false,
        code: "SETUP_REQUIRED",
        message: "Online booking is not available in this environment yet.",
      },
      { status: 503 },
    );
  }

  const ip = clientIpFromHeaders(request.headers);
  const limit = rateLimit(`booking:${ip}`, {
    limit: 10,
    windowMs: 10 * 60_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many booking attempts. Please wait a few minutes and try again.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_REQUEST", message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = bookingRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: parsed.error.issues[0]?.message ?? "Please check your details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const result = await createBooking(parsed.data);

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, code: result.code, message: result.message },
        { status: result.status },
      );
    }

    return NextResponse.json(
      { ok: true, token: result.token },
      { status: 201 },
    );
  } catch (error) {
    console.error("Booking creation failed", error);
    return NextResponse.json(
      {
        ok: false,
        code: "BOOKING_FAILED",
        message: "We could not complete your booking. Please try again.",
      },
      { status: 500 },
    );
  }
}
