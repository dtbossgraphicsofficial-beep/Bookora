"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { createBusinessAction } from "@/app/actions/business";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input, Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import {
  BUSINESS_CATEGORIES,
  CURRENCIES,
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
} from "@/lib/constants";
import { slugify } from "@/lib/utils";

export function CreateBusinessForm({ timezones }: { timezones: string[] }) {
  const [state, action] = useActionState(createBusinessAction, null);
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);

  return (
    <form action={action} className="space-y-5">
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Business name"
          htmlFor="name"
          error={state?.fieldErrors?.name}
          className="sm:col-span-2"
        >
          <Input
            id="name"
            name="name"
            placeholder="Kampala Cuts"
            required
            onChange={(event) => {
              if (!slugTouched) setSlug(slugify(event.target.value));
            }}
          />
        </Field>

        <Field
          label="Booking link"
          htmlFor="slug"
          error={state?.fieldErrors?.slug}
          hint="Lowercase letters, numbers and hyphens."
          className="sm:col-span-2"
        >
          <div className="flex items-center gap-2">
            <span className="hidden shrink-0 text-sm text-ink-soft sm:inline">
              /book/
            </span>
            <Input
              id="slug"
              name="slug"
              value={slug}
              onChange={(event) => {
                setSlugTouched(true);
                setSlug(slugify(event.target.value));
              }}
              placeholder="kampala-cuts"
              required
              minLength={2}
              maxLength={60}
            />
          </div>
        </Field>

        <Field label="Category" htmlFor="category" error={state?.fieldErrors?.category}>
          <Select id="category" name="category" defaultValue="Barber shop">
            {BUSINESS_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Timezone" htmlFor="timezone" error={state?.fieldErrors?.timezone}>
          <Input
            id="timezone"
            name="timezone"
            list="timezone-options"
            defaultValue={DEFAULT_TIMEZONE}
            required
          />
          <datalist id="timezone-options">
            {timezones.map((tz) => (
              <option key={tz} value={tz} />
            ))}
          </datalist>
        </Field>

        <Field
          label="Contact phone"
          htmlFor="phone"
          optional
          error={state?.fieldErrors?.phone}
        >
          <Input id="phone" name="phone" type="tel" placeholder="+256 700 000 000" />
        </Field>

        <Field
          label="Contact email"
          htmlFor="email"
          optional
          error={state?.fieldErrors?.email}
        >
          <Input id="email" name="email" type="email" placeholder="hello@business.com" />
        </Field>

        <Field
          label="Address or location"
          htmlFor="address"
          optional
          error={state?.fieldErrors?.address}
          className="sm:col-span-2"
        >
          <Input id="address" name="address" placeholder="Kampala, Uganda" />
        </Field>

        <Field
          label="Description"
          htmlFor="description"
          optional
          error={state?.fieldErrors?.description}
          hint="A short introduction shown on your booking page."
          className="sm:col-span-2"
        >
          <Textarea
            id="description"
            name="description"
            placeholder="Precision cuts, beard trims and a relaxed chair. Walk-ins welcome when there is space."
          />
        </Field>

        <Field label="Currency" htmlFor="currency" error={state?.fieldErrors?.currency}>
          <Select id="currency" name="currency" defaultValue={DEFAULT_CURRENCY}>
            {CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <SubmitButton pendingLabel="Creating business…">
          Save and continue
        </SubmitButton>
        <Link href="/app" className="text-sm text-ink-soft hover:text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}
