import type { Metadata } from "next";

import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Reset your password",
};

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Reset your password
        </h1>
        <p className="text-sm leading-relaxed text-ink-soft">
          Enter the email address you signed up with and we&apos;ll send you a
          reset link.
        </p>
      </header>
      <ForgotPasswordForm />
    </div>
  );
}
