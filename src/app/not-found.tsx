import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-svh flex-col items-center justify-center gap-6 px-5 py-16 text-center focus:outline-none"
    >
      <Logo />
      <div className="space-y-2">
        <p className="font-display text-6xl font-semibold tracking-tight text-ink-soft/60">
          404
        </p>
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-soft">
          The link may be wrong, or the booking page may not be published yet.
        </p>
      </div>
      <Link href="/" className={buttonStyles()}>
        Go home
      </Link>
    </main>
  );
}
