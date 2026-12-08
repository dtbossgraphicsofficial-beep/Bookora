import { AlertTriangle } from "lucide-react";
import Link from "next/link";

import { setupMissing } from "@/lib/env-server";

export function SetupNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-accent/30 bg-accent-soft/70 p-4 text-sm text-[#6b470a]">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
        <div className="space-y-1.5">
          <p className="font-semibold">Supabase setup is not finished</p>
          {!compact ? (
            <p className="leading-relaxed">
              Add your project credentials to <code className="rounded bg-white/60 px-1">.env.local</code>, then apply the database
              migration.
            </p>
          ) : null}
          <p className="leading-relaxed">
            Missing: {setupMissing.join(", ") || "configuration"}.
          </p>
          <Link
            href="/setup"
            className="inline-block font-semibold underline underline-offset-4"
          >
            Open the setup guide
          </Link>
        </div>
      </div>
    </div>
  );
}
