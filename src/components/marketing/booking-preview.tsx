import { CalendarCheck, ChevronRight, Clock, MapPin } from "lucide-react";

const services = [
  { name: "Signature haircut", meta: "45 min · UGX 30,000", selected: true },
  { name: "Beard trim", meta: "20 min · UGX 15,000" },
  { name: "Cut + beard", meta: "60 min · UGX 40,000" },
];

const dates = [
  { weekday: "Mon", day: "14" },
  { weekday: "Tue", day: "15", selected: true },
  { weekday: "Wed", day: "16" },
  { weekday: "Thu", day: "17" },
  { weekday: "Fri", day: "18" },
];

const times = ["9:00 am", "9:30 am", "10:00 am", "11:15 am", "1:00 pm", "2:30 pm"];

/** Static product mock used on the marketing site. Not connected to data. */
export function BookingPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[2rem] bg-brand/5 blur-xl"
      />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_24px_60px_-30px_rgba(20,33,29,0.35)]">
        <div className="flex items-center gap-2 border-b border-line bg-canvas px-4 py-3">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <div className="ml-3 flex-1 rounded-md bg-surface px-3 py-1.5 text-[11px] text-ink-soft">
            bookora.app/book/kampala-cuts
          </div>
        </div>

        <div className="space-y-5 p-5">
          <div className="flex items-start gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white">
              KC
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-lg font-semibold leading-tight">
                Kampala Cuts
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink-soft">
                <span>Barber shop</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" aria-hidden /> Kampala
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Choose a service
            </p>
            <div className="space-y-2">
              {services.map((service) => (
                <div
                  key={service.name}
                  className={
                    service.selected
                      ? "flex items-center justify-between rounded-xl border border-brand bg-brand-soft/60 px-3 py-2.5"
                      : "flex items-center justify-between rounded-xl border border-line px-3 py-2.5"
                  }
                >
                  <div>
                    <p className="text-xs font-medium text-ink">{service.name}</p>
                    <p className="text-[10px] text-ink-soft">{service.meta}</p>
                  </div>
                  <ChevronRight className="size-3.5 text-ink-soft" aria-hidden />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Pick a day
            </p>
            <div className="flex gap-2">
              {dates.map((date) => (
                <div
                  key={date.day}
                  className={
                    date.selected
                      ? "flex-1 rounded-xl bg-brand px-1 py-2 text-center text-white"
                      : "flex-1 rounded-xl border border-line px-1 py-2 text-center"
                  }
                >
                  <p className="text-[9px] uppercase tracking-wide opacity-80">
                    {date.weekday}
                  </p>
                  <p className="text-sm font-semibold">{date.day}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Available times
            </p>
            <div className="grid grid-cols-3 gap-2">
              {times.map((time, index) => (
                <div
                  key={time}
                  className={
                    index === 2
                      ? "rounded-lg bg-brand px-2 py-1.5 text-center text-[10px] font-medium text-white"
                      : "rounded-lg border border-line px-2 py-1.5 text-center text-[10px] text-ink-soft"
                  }
                >
                  {time}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-canvas px-3 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Clock className="size-3" aria-hidden /> 45 min · Tue 15
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-[11px] font-medium text-white">
              <CalendarCheck className="size-3" aria-hidden /> Book
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
