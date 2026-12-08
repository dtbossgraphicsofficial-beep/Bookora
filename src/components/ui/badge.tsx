import type { ReactNode } from "react";

import { STATUS_LABELS, type AppointmentStatus } from "@/lib/constants";
import { cn } from "@/lib/utils";

const toneStyles = {
  brand: "bg-brand-soft text-brand-dark",
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
  neutral: "border border-line bg-canvas text-ink-soft",
  warning: "bg-accent-soft text-[#8a5a0b]",
} as const;

export type BadgeTone = keyof typeof toneStyles;

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusTone: Record<AppointmentStatus, BadgeTone> = {
  confirmed: "success",
  completed: "brand",
  cancelled: "danger",
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <Badge tone={statusTone[status]}>
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "confirmed" && "bg-success",
          status === "completed" && "bg-brand",
          status === "cancelled" && "bg-danger",
        )}
      />
      {STATUS_LABELS[status]}
    </Badge>
  );
}
