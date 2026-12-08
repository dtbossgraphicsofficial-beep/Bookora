import { CalendarDays, Check, Clock3, Users } from "lucide-react";

const rows = [
  {
    time: "9:30 am",
    name: "Amina Nakato",
    service: "Signature haircut",
    status: "Confirmed",
    tone: "success",
  },
  {
    time: "11:00 am",
    name: "Brian Okello",
    service: "Beard trim",
    status: "Confirmed",
    tone: "success",
  },
  {
    time: "2:15 pm",
    name: "Grace Atim",
    service: "Cut + beard",
    status: "Completed",
    tone: "brand",
  },
];

/** Static dashboard mock used on the marketing site. Not connected to data. */
export function DashboardPreview() {
  return (
    <div className="reveal overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-brand text-[10px] font-semibold text-white shadow-sm">
            KC
          </div>
          <div>
            <p className="text-xs font-semibold">Kampala Cuts</p>
            <p className="text-[10px] text-ink-soft">Dashboard</p>
          </div>
        </div>
        <div className="rounded-full bg-success-soft px-2.5 py-1 text-[10px] font-medium text-success">
          Page published
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 border-b border-line px-5 py-4">
        {[
          { label: "Upcoming", value: "12", icon: CalendarDays },
          { label: "Today", value: "4", icon: Clock3 },
          { label: "Completed", value: "38", icon: Check },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-line bg-canvas/70 px-3 py-3"
          >
            <stat.icon className="size-3.5 text-brand" aria-hidden />
            <p className="mt-2 text-lg font-semibold leading-none tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1 text-[10px] text-ink-soft">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="divide-y divide-line">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center gap-3 px-5 py-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-brand-soft text-[10px] font-semibold text-brand-dark">
              {row.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{row.name}</p>
              <p className="truncate text-[10px] text-ink-soft">{row.service}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-medium">{row.time}</p>
              <p
                className={
                  row.tone === "success"
                    ? "text-[9px] text-success"
                    : "text-[9px] text-brand"
                }
              >
                {row.status}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-canvas px-5 py-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] text-ink-soft">
          <Users className="size-3" aria-hidden /> 6 services active
        </span>
        <span className="text-[10px] font-medium text-brand">View all</span>
      </div>
    </div>
  );
}
