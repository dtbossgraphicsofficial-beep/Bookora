import { LogOut } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { logoutAction } from "@/app/actions/auth";
import { PageHeader } from "@/components/app/page-header";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { getBusinessForUser, requireUser } from "@/lib/auth";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { user, supabase } = await requireUser("/app/settings");

  const [{ data: profile }, business] = await Promise.all([
    supabase.from("profiles").select("name").eq("id", user.id).maybeSingle(),
    getBusinessForUser(supabase, user.id),
  ]);

  const name = profile?.name ?? "";
  const fallbackName = user.email?.split("@")[0] ?? "";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Settings"
        description="Your account and business preferences."
      />

      <Card>
        <CardHeader
          title="Your profile"
          description="Used to greet you in the dashboard."
        />
        <CardBody>
          <ProfileForm name={name || fallbackName} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Account" />
        <CardBody className="space-y-4">
          <div>
            <p className="text-xs text-ink-soft">Email address</p>
            <p className="text-sm font-medium">{user.email}</p>
          </div>
          <div className="rounded-xl bg-canvas px-4 py-3 text-xs leading-relaxed text-ink-soft">
            Your email is used to sign in and to receive password reset links.
            It is never shown on your public booking page — that uses the contact
            email from your business details.
          </div>
        </CardBody>
      </Card>

      {business ? (
        <Card>
          <CardHeader title="Business" />
          <CardBody className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">{business.name}</p>
              <p className="text-xs text-ink-soft">
                /book/{business.slug} · {business.timezone} · {business.currency}
              </p>
            </div>
            <Link
              href="/app/booking-page"
              className={buttonStyles({ variant: "secondary", size: "sm" })}
            >
              Edit business details
            </Link>
          </CardBody>
        </Card>
      ) : null}

      <Card>
        <CardHeader
          title="Sign out"
          description="You can log back in at any time."
        />
        <CardBody>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-danger/40 hover:text-danger"
            >
              <LogOut className="size-4" aria-hidden />
              Log out
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
