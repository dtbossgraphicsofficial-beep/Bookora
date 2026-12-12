import { LogOut } from "lucide-react";
import Link from "next/link";

import { logoutAction } from "@/app/actions/auth";
import { AppNav } from "@/components/app/app-nav";
import { Logo } from "@/components/brand/logo";
import { getBusinessForUser, requireUser } from "@/lib/auth";
import { initials } from "@/lib/utils";

// The dashboard reads the session cookie and live data on every request.
export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, supabase } = await requireUser();

  const [{ data: profile }, business] = await Promise.all([
    supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .maybeSingle(),
    getBusinessForUser(supabase, user.id),
  ]);

  const displayName =
    profile?.name?.trim() || user.email?.split("@")[0] || "Account";
  const businessLabel = business?.name || "Set up your business";

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-svh flex-col border-r border-line bg-surface lg:flex">
        <div className="px-5 py-5">
          <Logo />
        </div>

        <AppNav />

        <div className="mt-auto space-y-3 border-t border-line p-4">
          <Link
            href="/app/settings"
            className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-canvas"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand-dark ring-1 ring-brand/10">
              {initials(displayName)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{displayName}</p>
              <p className="truncate text-xs text-ink-soft">{user.email}</p>
            </div>
          </Link>

          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
            >
              <LogOut className="size-4" aria-hidden />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-svh flex-col">
        <div className="lg:hidden">
          <div className="flex h-14 items-center justify-between border-b border-line bg-surface px-4">
            <Logo />
            <Link
              href="/app/settings"
              className="flex size-9 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand-dark ring-1 ring-brand/10"
            >
              {initials(displayName)}
              <span className="sr-only">Account settings</span>
            </Link>
          </div>
          <div className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur-xl">
            <AppNav variant="horizontal" />
          </div>
        </div>

        <div className="hidden items-center justify-between gap-4 border-b border-line bg-canvas/80 px-8 py-3 backdrop-blur-xl lg:flex">
          <p className="text-sm font-medium text-ink-soft">{businessLabel}</p>
          <div className="flex items-center gap-3">
            {business?.is_published ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                <span className="size-1.5 rounded-full bg-success" aria-hidden />
                Page published
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                <span className="size-1.5 rounded-full bg-line-strong" aria-hidden />
                Page not published
              </span>
            )}
          </div>
        </div>

        <main
          id="main"
          tabIndex={-1}
          className="flex-1 px-4 py-6 focus:outline-none sm:px-8 sm:py-8"
        >
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
