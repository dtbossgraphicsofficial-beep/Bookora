import { Check } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SetupNotice } from "@/components/setup-notice";
import { supabaseConfigured } from "@/lib/env";

const highlights = [
  "A public booking page for your business",
  "Services with prices and durations",
  "Weekly opening hours you control",
  "Appointments you can manage in one place",
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand-dark px-10 py-10 text-white lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-white/5"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-accent/10"
        />

        <Logo tone="dark" className="relative" />

        <div className="relative max-w-sm space-y-7">
          <p className="font-editorial text-3xl leading-snug">
            Less back-and-forth. More appointments that just happen.
          </p>
          <ul className="space-y-3 text-sm text-white/80">
            {highlights.map((item, index) => (
              <li
                key={item}
                className={`flex animate-fade-up items-start gap-2.5 anim-delay-${index + 1}`}
              >
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs leading-relaxed text-white/50">
          Built for salons, barber shops, consultants and independent beauty
          professionals.
        </p>
      </aside>

      <main id="main" tabIndex={-1} className="flex min-h-svh flex-col px-5 py-6 focus:outline-none sm:px-8">
        <div className="flex items-center justify-between lg:hidden">
          <Logo />
          <Link
            href="/"
            className="text-sm font-medium text-ink-soft hover:text-ink"
          >
            Back to site
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm space-y-6">
            {!supabaseConfigured ? <SetupNotice compact /> : null}
            {children}
          </div>
        </div>

        <p className="text-center text-xs text-ink-soft">
          © {new Date().getFullYear()} Bookora ·{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link href="/terms" className="underline underline-offset-4">
            Terms
          </Link>
        </p>
      </main>
    </div>
  );
}
