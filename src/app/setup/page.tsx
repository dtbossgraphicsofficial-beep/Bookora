import {
  CheckCircle2,
  Database,
  KeyRound,
  Terminal,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { supabaseConfigured } from "@/lib/env";
import { serverSupabaseConfigured, setupMissing } from "@/lib/env-server";

export const metadata: Metadata = {
  title: "Setup",
  robots: { index: false, follow: false },
};

const envVars = [
  {
    key: "NEXT_PUBLIC_SUPABASE_URL",
    description: "Project URL from Supabase → Project Settings → API.",
  },
  {
    key: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    description: "The public anon/publishable key.",
  },
  {
    key: "SUPABASE_SERVICE_ROLE_KEY",
    description:
      "Secret service role key. Server-only — never expose it to the browser.",
  },
];

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-ink px-4 py-3 text-xs leading-relaxed text-white/90">
      <code>{children}</code>
    </pre>
  );
}

export default function SetupPage() {
  const ready = supabaseConfigured && serverSupabaseConfigured;

  return (
    <div className="min-h-svh">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-5">
        <Logo />
        <Link href="/" className="text-sm font-medium text-ink-soft hover:text-ink">
          Back to site
        </Link>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl space-y-6 px-5 pb-16 focus:outline-none"
      >
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Finish connecting Supabase
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            Bookora stores businesses, services and appointments in Supabase and
            uses Supabase Auth for owners. Add your project credentials and apply
            the database migration to get started.
          </p>
        </div>

        {ready ? (
          <div className="flex items-start gap-3 rounded-2xl border border-success/20 bg-success-soft px-4 py-3 text-sm text-[#045c37]">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">Supabase is configured</p>
              <p className="leading-relaxed">
                If something still fails, confirm the migration was applied and
                your environment variables point at the same project.
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-accent/30 bg-accent-soft/70 px-4 py-3 text-sm text-[#6b470a]">
            <p className="font-semibold">Missing configuration</p>
            <p className="mt-1 leading-relaxed">
              {setupMissing.join(", ") || "Environment variables"}.
            </p>
          </div>
        )}

        <Card>
          <CardHeader
            title="1. Add environment variables"
            description="Create .env.local in the project root with these values."
            action={<KeyRound className="size-5 text-ink-soft" aria-hidden />}
          />
          <CardBody className="space-y-4">
            <Code>{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3005`}</Code>
            <ul className="space-y-2.5">
              {envVars.map((item) => (
                <li key={item.key} className="text-sm leading-relaxed text-ink-soft">
                  <code className="rounded bg-canvas px-1.5 py-0.5 text-xs text-ink">
                    {item.key}
                  </code>
                  <span className="ml-2">{item.description}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="2. Apply the database migration"
            description="The schema includes tables, constraints, RLS policies and the transactional booking function."
            action={<Database className="size-5 text-ink-soft" aria-hidden />}
          />
          <CardBody className="space-y-4">
            <p className="text-sm leading-relaxed text-ink-soft">
              With the Supabase CLI installed and linked to your project:
            </p>
            <Code>{`supabase link --project-ref <your-project-ref>
supabase db push`}</Code>
            <p className="text-sm leading-relaxed text-ink-soft">
              Or open the Supabase SQL editor and run the contents of{" "}
              <code className="rounded bg-canvas px-1.5 py-0.5 text-xs text-ink">
                supabase/migrations/0001_init.sql
              </code>
              .
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="3. Create your account and seed data"
            description="Optional: add a demo business to explore the booking flow."
            action={<Terminal className="size-5 text-ink-soft" aria-hidden />}
          />
          <CardBody className="space-y-4">
            <p className="text-sm leading-relaxed text-ink-soft">
              Restart the dev server after saving .env.local, then sign up at{" "}
              <Link href="/signup" className="font-medium text-brand hover:underline">
                /signup
              </Link>
              . To insert demo data, run:
            </p>
            <Code>{`npm run seed`}</Code>
            <p className="text-xs leading-relaxed text-ink-soft">
              Seeding needs the service role key and creates a demo business with
              services, opening hours and a published booking page.
            </p>
          </CardBody>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Link href="/signup" className={buttonStyles()}>
            Create an account
          </Link>
          <Link
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ variant: "secondary" })}
          >
            Open Supabase dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
