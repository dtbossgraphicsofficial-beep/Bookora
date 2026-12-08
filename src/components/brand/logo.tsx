import { CalendarCheck } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight",
        tone === "light" ? "text-ink" : "text-white",
        className,
      )}
      aria-label="Bookora home"
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-xl",
          tone === "light" ? "bg-brand text-white" : "bg-white/15 text-white",
        )}
      >
        <CalendarCheck className="size-5" aria-hidden />
      </span>
      Bookora
    </Link>
  );
}
