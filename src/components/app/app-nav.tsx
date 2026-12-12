"use client";

import {
  CalendarDays,
  Clock3,
  Globe2,
  LayoutDashboard,
  Scissors,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/app/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/app/services", label: "Services", icon: Scissors },
  { href: "/app/availability", label: "Availability", icon: Clock3 },
  { href: "/app/booking-page", label: "Booking page", icon: Globe2 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function AppNav({
  variant = "vertical",
}: {
  variant?: "vertical" | "horizontal";
}) {
  const pathname = usePathname();
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  const isActive = (href: string, exact?: boolean) =>
    exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  // Keep the current section visible in the narrow horizontal rail.
  useEffect(() => {
    if (variant !== "horizontal") return;
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname, variant]);

  if (variant === "horizontal") {
    return (
      <nav
        className="rail-x no-scrollbar edge-fade-x flex gap-1 overflow-x-auto px-3 py-1.5"
        aria-label="Dashboard"
      >
        {items.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={active ? activeRef : undefined}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-[13px] font-medium transition-colors",
                active
                  ? "bg-brand text-white shadow-sm"
                  : "text-ink-soft hover:bg-canvas hover:text-ink",
              )}
              aria-current={active ? "page" : undefined}
            >
              <item.icon className="size-3.5" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="space-y-0.5 px-3" aria-label="Dashboard">
      {items.map((item) => {
        const active = isActive(item.href, item.exact);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-[background-color,color,transform] duration-200",
              active
                ? "bg-brand-soft font-medium text-brand-dark before:absolute before:-left-3 before:top-1/2 before:h-5 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-brand"
                : "text-ink-soft hover:translate-x-0.5 hover:bg-canvas hover:text-ink",
            )}
            aria-current={active ? "page" : undefined}
          >
            <item.icon
              className={cn("size-4", active ? "text-brand" : "text-ink-soft")}
              aria-hidden
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
