import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";

export function CtaBand({
  title = "Ready to take bookings online?",
  description = "Create your booking page, add your services and opening hours, then share one link.",
  primaryHref = "/signup",
  primaryLabel = "Create your booking page",
  secondaryHref = "/how-it-works",
  secondaryLabel = "See how it works",
}: {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
      <div className="reveal relative overflow-hidden rounded-3xl bg-brand-dark px-6 py-12 text-white shadow-float sm:px-10 sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(255,255,255,0.1),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-white/5"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-accent/10"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href={primaryHref}
              className={buttonStyles({
                size: "lg",
                className:
                  "bg-white text-ink shadow-none hover:bg-white/90 hover:text-ink",
              })}
            >
              {primaryLabel}
            </Link>
            <Link
              href={secondaryHref}
              className={buttonStyles({
                variant: "ghost",
                size: "lg",
                className: "text-white hover:bg-white/10 hover:text-white",
              })}
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
