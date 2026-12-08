"use client";

import { useActionState } from "react";

import { updateBusinessAction } from "@/app/actions/business";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input, Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { BUSINESS_CATEGORIES, CURRENCIES } from "@/lib/constants";
import type { Business } from "@/lib/types";

export function BusinessProfileForm({
  business,
  timezones,
}: {
  business: Business;
  timezones: string[];
}) {
  const [state, action] = useActionState(updateBusinessAction, null);

  const categories = BUSINESS_CATEGORIES.includes(
    business.category as (typeof BUSINESS_CATEGORIES)[number],
  )
    ? BUSINESS_CATEGORIES
    : [business.category, ...BUSINESS_CATEGORIES];

  const currencies = CURRENCIES.some((currency) => currency.code === business.currency)
    ? CURRENCIES
    : [{ code: business.currency, label: business.currency }, ...CURRENCIES];

  return (
    <form action={action} className="space-y-5">
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state?.message ? <Alert tone="success">{state.message}</Alert> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Business name"
          htmlFor="name"
          error={state?.fieldErrors?.name}
          className="sm:col-span-2"
        >
          <Input id="name" name="name" defaultValue={business.name} required />
        </Field>

        <Field
          label="Booking link"
          htmlFor="slug"
          error={state?.fieldErrors?.slug}
          hint="Changing this breaks previously shared links."
          className="sm:col-span-2"
        >
          <div className="flex items-center gap-2">
            <span className="hidden shrink-0 text-sm text-ink-soft sm:inline">
              /book/
            </span>
            <Input
              id="slug"
              name="slug"
              defaultValue={business.slug}
              required
              minLength={2}
              maxLength={60}
            />
          </div>
        </Field>

        <Field label="Category" htmlFor="category" error={state?.fieldErrors?.category}>
          <Select id="category" name="category" defaultValue={business.category}>
            {categories.map((category) => (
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
            list="business-timezones"
            defaultValue={business.timezone}
            required
          />
          <datalist id="business-timezones">
            {timezones.map((zone) => (
              <option key={zone} value={zone} />
            ))}
          </datalist>
        </Field>

        <Field label="Contact phone" htmlFor="phone" optional error={state?.fieldErrors?.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            defaultValue={business.phone}
            placeholder="+256 700 000 000"
          />
        </Field>

        <Field label="Contact email" htmlFor="email" optional error={state?.fieldErrors?.email}>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={business.email}
            placeholder="hello@business.com"
          />
        </Field>

        <Field
          label="Address or location"
          htmlFor="address"
          optional
          error={state?.fieldErrors?.address}
          className="sm:col-span-2"
        >
          <Input
            id="address"
            name="address"
            defaultValue={business.address}
            placeholder="Kampala, Uganda"
          />
        </Field>

        <Field
          label="Description"
          htmlFor="description"
          optional
          error={state?.fieldErrors?.description}
          hint="Shown on your public booking page."
          className="sm:col-span-2"
        >
          <Textarea
            id="description"
            name="description"
            defaultValue={business.description}
            placeholder="Tell customers what you offer and what to expect."
            maxLength={1200}
          />
        </Field>

        <Field label="Currency" htmlFor="currency" error={state?.fieldErrors?.currency}>
          <Select id="currency" name="currency" defaultValue={business.currency}>
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="flex items-center gap-3 border-t border-line pt-5">
        <SubmitButton pendingLabel="Saving details…">Save details</SubmitButton>
      </div>
    </form>
  );
}
