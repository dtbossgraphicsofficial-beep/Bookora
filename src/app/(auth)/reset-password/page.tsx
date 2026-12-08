import type { Metadata } from "next";
import Link from "next/link";

import { getSessionUser } from "@/lib/auth";
import { Alert } from "@/components/ui/alert";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = {
  title: "Choose a new password",
};

export default async function ResetPasswordPage() {
  const { user } = await getSessionUser();

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Choose a new password
        </h1>
        <p className="text-sm leading-relaxed text-ink-soft">
          Pick something you haven&apos;t used before.
        </p>
      </header>

      {user ? (
        <ResetPasswordForm />
      ) : (
        <div className="space-y-4">
          <Alert tone="error" title="This reset link is invalid or expired">
            Reset links can only be used once. Request a fresh link to continue.
          </Alert>
          <Link
            href="/forgot-password"
            className="inline-flex text-sm font-medium text-brand hover:underline"
          >
            Request a new reset link
          </Link>
        </div>
      )}
    </div>
  );
}
