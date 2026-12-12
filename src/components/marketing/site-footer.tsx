import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { contactEmail } from "@/lib/env";

const columns = [
  {
    heading: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "Get started",
    links: [
      { href: "/signup", label: "Create an account" },
      { href: "/login", label: "Log in" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
            A simple way for small service businesses to accept bookings online
            and keep appointments organized.
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex min-h-9 items-center text-sm font-medium text-brand transition-colors hover:text-brand-dark"
          >
            {contactEmail}
          </a>
        </div>

        {columns.map((column) => (
          <div key={column.heading} className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
              {column.heading}
            </h2>
            <ul className="space-y-0.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-ink-soft transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Bookora. All rights reserved.</p>
          <p>Made for small service businesses.</p>
        </div>
      </div>
    </footer>
  );
}
