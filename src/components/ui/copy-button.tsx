"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button, type ButtonVariant } from "@/components/ui/button";

export function CopyButton({
  value,
  label = "Copy link",
  variant = "secondary",
  className,
}: {
  value: string;
  label?: string;
  variant?: ButtonVariant;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", value);
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      onClick={copy}
      className={className}
      aria-live="polite"
    >
      {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      {copied ? "Copied" : label}
    </Button>
  );
}
