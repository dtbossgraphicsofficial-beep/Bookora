"use client";

import { useActionState, useState } from "react";

import { Alert } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";
import { saveHoursAction } from "@/app/actions/hours";
import { DAY_NAMES } from "@/lib/constants";

export type HourRow = {
  day_of_week: number;
  is_closed: boolean;
  opening_time: string;
  closing_time: string;
};

export function HoursForm({ hours }: { hours: HourRow[] }) {
  const [state, action] = useActionState(saveHoursAction, null);
  const [closed, setClosed] = useState(() =>
    hours.map((hour) => hour.is_closed),
  );

  return (
    <form action={action} className="space-y-5">
      {state?.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state?.message ? <Alert tone="success">{state.message}</Alert> : null}
      {state?.fieldErrors?.hours?.length ? (
        <Alert tone="error" title="Check these hours">
          <ul className="list-disc space-y-1 pl-4">
            {state.fieldErrors.hours.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </Alert>
      ) : null}

      <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {hours.map((hour, index) => (
          <div
            key={hour.day_of_week}
            className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div className="flex items-center gap-3 sm:w-44">
              <input
                type="checkbox"
                id={`day_${hour.day_of_week}_closed`}
                name={`day_${hour.day_of_week}_closed`}
                checked={closed[index]}
                onChange={(event) =>
                  setClosed((current) =>
                    current.map((value, position) =>
                      position === index ? event.target.checked : value,
                    ),
                  )
                }
                className="size-5 accent-brand"
              />
              <label
                htmlFor={`day_${hour.day_of_week}_closed`}
                className="text-sm font-medium"
              >
                {DAY_NAMES[hour.day_of_week]}
              </label>
              {closed[index] ? (
                <span className="text-xs text-ink-soft">Closed</span>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              {closed[index] ? (
                <>
                  {/* Disabled inputs are not submitted, so keep the stored
                      values when a day is closed. */}
                  <input
                    type="hidden"
                    name={`day_${hour.day_of_week}_open`}
                    value={hour.opening_time.slice(0, 5)}
                  />
                  <input
                    type="hidden"
                    name={`day_${hour.day_of_week}_close`}
                    value={hour.closing_time.slice(0, 5)}
                  />
                </>
              ) : null}
              <input
                type="time"
                name={`day_${hour.day_of_week}_open`}
                defaultValue={hour.opening_time.slice(0, 5)}
                disabled={closed[index]}
                aria-label={`${DAY_NAMES[hour.day_of_week]} opening time`}
                className="h-11 rounded-xl border border-line-strong bg-surface px-3 text-sm text-ink disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-soft"
              />
              <span className="text-sm text-ink-soft">to</span>
              <input
                type="time"
                name={`day_${hour.day_of_week}_close`}
                defaultValue={hour.closing_time.slice(0, 5)}
                disabled={closed[index]}
                aria-label={`${DAY_NAMES[hour.day_of_week]} closing time`}
                className="h-11 rounded-xl border border-line-strong bg-surface px-3 text-sm text-ink disabled:cursor-not-allowed disabled:bg-canvas disabled:text-ink-soft"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton pendingLabel="Saving hours…">Save opening hours</SubmitButton>
        <p id="hours-timezone-hint" className="text-xs text-ink-soft">
          Times are in your business timezone.
        </p>
      </div>
    </form>
  );
}
