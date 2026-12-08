import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { CopyButton } from "@/components/ui/copy-button";
import { Badge } from "@/components/ui/badge";

export function BookingLinkCard({
  url,
  published,
  compact = false,
}: {
  url: string;
  published: boolean;
  compact?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <code className="min-w-0 flex-1 truncate rounded-lg border border-line bg-canvas px-3 py-2 text-xs text-ink-soft">
          {url}
        </code>
        <CopyButton value={url} label="Copy" />
        <Link
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand/40 hover:bg-brand-soft/60"
        >
          <ExternalLink className="size-4" aria-hidden />
          View
        </Link>
      </div>
      {!compact ? (
        published ? (
          <Badge tone="success">Live — anyone with this link can book</Badge>
        ) : (
          <Badge tone="warning">
            Not published — customers cannot open this page yet
          </Badge>
        )
      ) : null}
    </div>
  );
}
