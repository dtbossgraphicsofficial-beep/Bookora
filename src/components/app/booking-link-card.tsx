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
        <code className="min-w-0 flex-1 truncate rounded-xl border border-line bg-canvas px-3 py-2.5 text-xs text-ink-soft">
          {url}
        </code>
        <CopyButton value={url} label="Copy" />
        <Link
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(15,31,27,0.03)] transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-brand-soft/50"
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
