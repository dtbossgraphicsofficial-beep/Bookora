import type { Metadata } from "next";

import { Alert } from "@/components/ui/alert";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Bookora dashboard.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="text-sm leading-relaxed text-ink-soft">
          Log in to manage appointments, services and your booking page.
        </p>
      </header>

      {params.error === "auth" ? (
        <Alert tone="error" title="That link could not be verified">
          It may have expired. Try logging in, or request a new email link.
        </Alert>
      ) : null}

      <LoginForm next={next} />
    </div>
  );
}
