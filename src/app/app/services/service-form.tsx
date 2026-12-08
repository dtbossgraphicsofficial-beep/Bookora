"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  createServiceAction,
  updateServiceAction,
} from "@/app/actions/services";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input, Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { CURRENCIES } from "@/lib/constants";

export type ServiceFormValues = {
  id?: string;
  name: string;
  description: string;
  duration_minutes: number;
  price: number;
  currency: string;
  is_active: boolean;
};

const DURATION_PRESETS = [15, 30, 45, 60, 90, 120];

export function ServiceForm({
  mode,
  businessCurrency,
  defaultValues,
}: {
  mode: "create" | "edit";
  businessCurrency: string;
  defaultValues?: ServiceFormValues;
}) {
  const action = mode === "edit" ? updateServiceAction : createServiceAction;
  const [state, formAction] = useActionState(action, null);

  const values: ServiceFormValues = defaultValues ?? {
    name: "",
    description: "",
    duration_minutes: 30,
    price: 0,
    currency: businessCurrency,
    is_active: true,
  };

  const currencyOptions = CURRENCIES.some(
    (currency) => currency.code === values.currency,
  )
    ? CURRENCIES
    : [
        { code: values.currency, label: values.currency },
        ...CURRENCIES,
      ];

  return (
    <form action={formAction} className="space-y-5">
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}

      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}

      <Field label="Service name" htmlFor="name" error={state?.fieldErrors?.name}>
        <Input
          id="name"
          name="name"
          defaultValue={values.name}
          placeholder="Signature haircut"
          required
          maxLength={100}
        />
      </Field>

      <Field
        label="Description"
        htmlFor="description"
        optional
        error={state?.fieldErrors?.description}
        hint="Shown under the service name on your booking page."
      >
        <Textarea
          id="description"
          name="description"
          defaultValue={values.description}
          placeholder="A precision cut, wash and finish."
          maxLength={500}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field
          label="Duration"
          htmlFor="duration_minutes"
          error={state?.fieldErrors?.duration_minutes}
          hint="Minutes"
        >
          <Input
            id="duration_minutes"
            name="duration_minutes"
            type="number"
            inputMode="numeric"
            min={5}
            max={720}
            step={5}
            list="duration-presets"
            defaultValue={values.duration_minutes}
            required
          />
          <datalist id="duration-presets">
            {DURATION_PRESETS.map((preset) => (
              <option key={preset} value={preset} />
            ))}
          </datalist>
        </Field>

        <Field label="Price" htmlFor="price" error={state?.fieldErrors?.price}>
          <Input
            id="price"
            name="price"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            defaultValue={values.price}
            required
          />
        </Field>

        <Field label="Currency" htmlFor="currency" error={state?.fieldErrors?.currency}>
          <Select id="currency" name="currency" defaultValue={values.currency}>
            {currencyOptions.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-line bg-canvas px-4 py-3">
        <input
          type="checkbox"
          name="is_active"
          defaultChecked={values.is_active}
          className="mt-0.5 size-4 accent-brand"
        />
        <span className="space-y-0.5">
          <span className="block text-sm font-medium">Active</span>
          <span className="block text-xs text-ink-soft">
            Active services appear on your booking page and can be booked.
          </span>
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <SubmitButton
          pendingLabel={mode === "edit" ? "Saving changes…" : "Creating service…"}
        >
          {mode === "edit" ? "Save changes" : "Create service"}
        </SubmitButton>
        <Link href="/app/services" className="text-sm text-ink-soft hover:text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}
