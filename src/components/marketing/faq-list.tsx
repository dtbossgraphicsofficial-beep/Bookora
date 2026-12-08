import { Plus } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      {items.map((item) => (
        <details key={item.question} className="group px-5 py-1 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink-soft transition-colors group-open:border-brand/20 group-open:bg-brand-soft group-open:text-brand">
              <Plus
                className="size-3.5 transition-transform duration-300 group-open:rotate-45"
                aria-hidden
              />
            </span>
          </summary>
          <p className="max-w-2xl pb-5 pr-10 text-sm leading-relaxed text-ink-soft">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
