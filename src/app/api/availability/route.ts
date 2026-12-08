import { NextResponse, type NextRequest } from "next/server";

import { getAvailability } from "@/lib/bookings";
import { serverSupabaseConfigured } from "@/lib/env-server";
import { availabilityQuerySchema } from "@/lib/validation";
import { clientIpFromHeaders, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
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
  const limit = rateLimit(`availability:${ip}`, {
    limit: 120,
    windowMs: 60_000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, code: "RATE_LIMITED", message: "Too many requests. Please slow down." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const { searchParams } = request.nextUrl;
  const parsed = availabilityQuerySchema.safeParse({
    slug: searchParams.get("slug") ?? undefined,
    serviceId: searchParams.get("serviceId") ?? undefined,
    date: searchParams.get("date") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_REQUEST",
        message: parsed.error.issues[0]?.message ?? "Invalid availability request.",
      },
      { status: 400 },
    );
  }

  try {
    const result = await getAvailability(parsed.data);

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, code: result.code, message: result.message },
        { status: result.status },
      );
    }

    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Availability lookup failed", error);
    return NextResponse.json(
      {
        ok: false,
        code: "UNAVAILABLE",
        message: "Availability is temporarily unavailable. Please try again.",
      },
      { status: 503 },
    );
  }
}
