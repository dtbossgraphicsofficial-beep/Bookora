"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";

export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString() ?? "";
    const from = formData.get("email")?.toString() ?? "";
    const message = formData.get("message")?.toString() ?? "";

    const subject = encodeURIComponent(`Bookora enquiry from ${name || "a business"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${from ? ` (${from})` : ""}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="contact-name">
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Amina Nakato"
            required
          />
        </Field>
        <Field label="Email address" htmlFor="contact-email">
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </Field>
      </div>

      <Field
        label="What would you like to ask?"
        htmlFor="contact-message"
        hint="Tell us about your business and how you manage bookings today."
      >
        <Textarea
          id="contact-message"
          name="message"
          placeholder="I run a barber shop and currently take bookings on WhatsApp…"
          required
        />
      </Field>

      <Button type="submit" className="w-full sm:w-auto">
        <Send className="size-4" aria-hidden />
        Compose email
      </Button>

      <p className="text-xs leading-relaxed text-ink-soft" aria-live="polite">
        {opened
          ? "Your email app should be open with the message ready to send."
          : "This opens your email app with the message filled in. Nothing is sent until you press send there."}
      </p>
    </form>
  );
}
