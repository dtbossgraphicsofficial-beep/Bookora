import type { Metadata } from "next";

import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create your Bookora account and publish your booking page.",
};

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Create your booking page
        </h1>
        <p className="text-sm leading-relaxed text-ink-soft">
          Start with your account. Next you&apos;ll add your business details,
          services and opening hours.
        </p>
      </header>
      <SignupForm />
    </div>
  );
}
