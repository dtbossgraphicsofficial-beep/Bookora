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
        "group inline-flex items-center gap-2.5 font-editorial text-[1.35rem] font-semibold tracking-tight",
        tone === "light" ? "text-ink" : "text-white",
        className,
      )}
      aria-label="Bookora home"
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-xl shadow-[0_1px_2px_rgba(15,31,27,0.12)] transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105",
          tone === "light"
            ? "bg-brand text-white"
            : "bg-white/15 text-white ring-1 ring-white/20",
        )}
      >
        <CalendarCheck className="size-5" aria-hidden />
      </span>
      Bookora
    </Link>
  );
}
