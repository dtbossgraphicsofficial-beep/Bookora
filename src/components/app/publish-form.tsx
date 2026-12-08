"use client";

import { useActionState } from "react";

import { savePublishedAction } from "@/app/actions/business";
import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";

export function PublishForm({
  published,
  canPublish,
  className,
}: {
  published: boolean;
  canPublish: boolean;
  className?: string;
}) {
  const [state, action] = useActionState(savePublishedAction, null);
  const disabled = !published && !canPublish;

  return (
    <form action={action} className={className}>
      <input type="hidden" name="is_published" value={published ? "false" : "true"} />

      {state?.error ? (
        <Alert tone="error" className="mb-3">
          {state.error}
        </Alert>
      ) : null}
      {state?.message ? (
        <Alert tone="success" className="mb-3">
          {state.message}
        </Alert>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton
          variant={published ? "secondary" : "primary"}
          pendingLabel={published ? "Hiding…" : "Publishing…"}
          disabled={disabled}
        >
          {published ? "Unpublish page" : "Publish page"}
        </SubmitButton>
        {disabled ? (
          <p className="text-xs text-ink-soft">
            Add an active service and at least one open day first.
          </p>
        ) : null}
      </div>
    </form>
  );
}
