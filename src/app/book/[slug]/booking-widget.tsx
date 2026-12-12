"use client";

import { ArrowRight, CalendarDays, Check, Clock3, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { buttonStyles } from "@/components/ui/button";
import type { BookingDate, PublicService, TimeSlot } from "@/lib/types";
import { cn, formatDuration, formatMoney } from "@/lib/utils";

type AvailabilityResponse =
  | { ok: true; date: string; timezone: string; closed: boolean; slots: TimeSlot[] }
  | { ok: false; code: string; message: string };

type AvailabilityEntry = { key: string; data: AvailabilityResponse };

type BookingResponse =
  | { ok: true; token: string }
  | { ok: false; code?: string; message: string };

async function fetchAvailability(
  slug: string,
  serviceId: string,
  dateISO: string,
  signal?: AbortSignal,
): Promise<AvailabilityResponse> {
  const params = new URLSearchParams({ slug, serviceId, date: dateISO });
  const response = await fetch(`/api/availability?${params.toString()}`, {
    signal,
  });
  return (await response.json()) as AvailabilityResponse;
}

export function BookingWidget({
  slug,
  services,
  bookingDates,
  currency,
}: {
  slug: string;
  services: PublicService[];
  bookingDates: BookingDate[];
  currency: string;
}) {
  const router = useRouter();

  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [dateISO, setDateISO] = useState(bookingDates[0]?.iso ?? "");
  const [availability, setAvailability] = useState<AvailabilityEntry | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);

  const selectedService = useMemo(
    () => services.find((service) => service.id === serviceId),
    [services, serviceId],
  );

  const selectedDate = useMemo(
    () => bookingDates.find((date) => date.iso === dateISO),
    [bookingDates, dateISO],
  );

  const requestKey = `${serviceId}:${dateISO}`;
  const current =
    availability && availability.key === requestKey ? availability.data : null;

  const slots = current?.ok ? current.slots : [];
  const dayClosed = current?.ok ? current.closed : false;
  const slotsError = current && !current.ok ? current.message : null;
  const slotsLoading = Boolean(serviceId && dateISO) && current === null;

  const activeSlot =
    selectedSlot && slots.some((slot) => slot.start === selectedSlot.start)
      ? selectedSlot
      : null;

  useEffect(() => {
    if (!serviceId || !dateISO) return;

    const controller = new AbortController();
    const key = `${serviceId}:${dateISO}`;

    fetchAvailability(slug, serviceId, dateISO, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setAvailability({ key, data });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof DOMException && error.name === "AbortError") return;
        setAvailability({
          key,
          data: {
            ok: false,
            code: "FETCH_FAILED",
            message: "We could not load available times. Please try again.",
          },
        });
      });

    return () => controller.abort();
  }, [slug, serviceId, dateISO]);

  async function refreshSlots() {
    if (!serviceId || !dateISO) return;
    const key = `${serviceId}:${dateISO}`;
    setRetrying(true);
    try {
      const data = await fetchAvailability(slug, serviceId, dateISO);
      setAvailability({ key, data });
    } catch {
      setAvailability({
        key,
        data: {
          ok: false,
          code: "FETCH_FAILED",
          message: "We could not load available times. Please try again.",
        },
      });
    } finally {
      setRetrying(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeSlot || !selectedService) {
      setSubmitError("Choose a time before confirming.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          serviceId,
          start: activeSlot.start,
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          note: formData.get("note"),
        }),
      });

      const data = (await response.json()) as BookingResponse;

      if (data.ok) {
        router.push(`/booking/confirmation/${data.token}`);
        return;
      }

      setSubmitError(data.message);
      if (data.code === "SLOT_UNAVAILABLE" || data.code === "OUTSIDE_HOURS") {
        setSelectedSlot(null);
        void refreshSlots();
      }
    } catch {
      setSubmitError("We could not complete your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (services.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-canvas p-6 text-sm text-ink-soft">
        This business has not added any bookable services yet. Please check back
        soon.
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <section className="animate-fade-up space-y-3">
        <StepHeading step={1} title="Choose a service" />
        <div className="space-y-2">
          {services.map((service) => {
            const active = service.id === serviceId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setServiceId(service.id)}
                aria-pressed={active}
                className={cn(
                  "group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-[border-color,background-color,box-shadow,transform] duration-200",
                  active
                    ? "border-brand/50 bg-brand-soft/60 ring-1 ring-brand/20"
                    : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card",
                )}
              >
                <span className="min-w-0 space-y-1">
                  <span className="block truncate text-sm font-medium">
                    {service.name}
                  </span>
                  {service.description ? (
                    <span className="line-clamp-2 block text-xs leading-relaxed text-ink-soft">
                      {service.description}
                    </span>
                  ) : null}
                  <span className="block text-xs text-ink-soft">
                    {formatDuration(service.duration_minutes)} ·{" "}
                    {formatMoney(service.price, service.currency || currency)}
                  </span>
                </span>
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line-strong bg-surface",
                  )}
                  aria-hidden
                >
                  {active ? <Check className="size-3" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="animate-fade-up space-y-3 anim-delay-1">
        <StepHeading step={2} title="Pick a day" />
        {bookingDates.length === 0 ? (
          <p className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
            No bookable days in the next 30 days. Please contact the business
            directly.
          </p>
        ) : (
          <div
            className="rail-x no-scrollbar edge-fade-x -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
            role="group"
            aria-label="Choose a day"
          >
            {bookingDates.map((date) => {
              const active = date.iso === dateISO;
              return (
                <button
                  key={date.iso}
                  type="button"
                  onClick={() => setDateISO(date.iso)}
                  aria-pressed={active}
                  aria-label={`${date.weekday} ${date.day} ${date.month}`}
                  className={cn(
                    "flex min-h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl border px-1 py-2.5 transition-[border-color,background-color,box-shadow,transform] duration-200",
                    active
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-line bg-surface hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card",
                  )}
                >
                  <span className="text-[10px] uppercase tracking-wide opacity-80">
                    {date.weekday}
                  </span>
                  <span className="text-base font-semibold leading-tight">
                    {date.day}
                  </span>
                  <span className="text-[10px] opacity-80">{date.month}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {bookingDates.length > 0 ? (
        <>
          <section className="animate-fade-up space-y-3 anim-delay-2">
            <StepHeading
              step={3}
              title="Choose a time"
              aside={
                !slotsLoading && !slotsError && slots.length > 0
                  ? `${slots.length} available`
                  : undefined
              }
            />
            <div aria-live="polite" aria-busy={slotsLoading || retrying}>
            {slotsLoading ? (
              <div className="flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-4 text-sm text-ink-soft">
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Loading available times…
              </div>
            ) : slotsError ? (
              <Alert tone="error">
                <p>{slotsError}</p>
                <button
                  type="button"
                  onClick={() => void refreshSlots()}
                  disabled={retrying}
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 disabled:opacity-60"
                >
                  {retrying ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" aria-hidden />
                      Checking again…
                    </>
                  ) : (
                    "Try again"
                  )}
                </button>
              </Alert>
            ) : dayClosed ? (
              <p className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
                Closed on this day. Choose another day.
              </p>
            ) : slots.length === 0 ? (
              <p className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
                No times available on this day. Try another day or service.
              </p>
            ) : (
              <div
                key={requestKey}
                className="grid animate-fade-in grid-cols-3 gap-2 sm:grid-cols-4"
              >
                {slots.map((slot) => {
                  const active = activeSlot?.start === slot.start;
                  return (
                    <button
                      key={slot.start}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-11 rounded-lg border px-2 py-2.5 text-xs font-medium transition-[border-color,background-color,box-shadow,transform] duration-200",
                        active
                          ? "border-brand bg-brand text-white shadow-sm"
                          : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card",
                      )}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            )}
            </div>
          </section>

          <section className="animate-fade-up space-y-3 anim-delay-3">
            <StepHeading step={4} title="Your details" />

            {activeSlot && selectedDate && selectedService ? (
              <div className="animate-fade-in flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-brand/15 bg-brand-soft/50 px-4 py-3 text-xs text-brand-dark" aria-live="polite">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden />
                  {selectedDate.weekday} {selectedDate.day} {selectedDate.month}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-3.5" aria-hidden />
                  {activeSlot.label} · {selectedService.name}
                </span>
              </div>
            ) : (
              <p id="booking-hint" className="text-xs text-ink-soft">
                Choose a time to continue.
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError ? <Alert tone="error">{submitError}</Alert> : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" htmlFor="customer-name">
                  <Input
                    id="customer-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Amina Nakato"
                    required
                    maxLength={80}
                  />
                </Field>
                <Field label="Phone number" htmlFor="customer-phone">
                  <Input
                    id="customer-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+256 700 000 000"
                    required
                    maxLength={25}
                  />
                </Field>
              </div>

              <Field label="Email address" htmlFor="customer-email">
                <Input
                  id="customer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </Field>

              <Field
                label="Note"
                htmlFor="customer-note"
                optional
                hint="Anything the business should know before your appointment."
              >
                <Textarea
                  id="customer-note"
                  name="note"
                  placeholder="First visit, running a few minutes late…"
                  maxLength={500}
                />
              </Field>

              <button
                type="submit"
                disabled={!activeSlot || submitting}
                aria-describedby={!activeSlot ? "booking-hint" : undefined}
                className={buttonStyles({
                  size: "lg",
                  className: "w-full",
                })}
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Booking…
                  </>
                ) : (
                  <>
                    Confirm booking
                    <ArrowRight className="size-4" aria-hidden />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-relaxed text-ink-soft">
                No account needed. Your booking is confirmed immediately.
              </p>
            </form>
          </section>
        </>
      ) : (
        <div className="rounded-2xl border border-line bg-canvas px-5 py-6 text-sm leading-relaxed text-ink-soft">
          <p className="font-medium text-ink">Booking is temporarily unavailable</p>
          <p className="mt-1">
            There are no open days in the next 30 days. Contact the business
            directly to arrange a time.
          </p>
        </div>
      )}
    </div>
  );
}

function StepHeading({
  step,
  title,
  aside,
}: {
  step: number;
  title: string;
  aside?: string;
}) {
  return (
    <h2 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
      <span className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand-dark ring-1 ring-brand/10">
        {step}
      </span>
      {title}
      {aside ? (
        <span className="ml-auto text-xs font-normal text-ink-soft">{aside}</span>
      ) : null}
    </h2>
  );
}
