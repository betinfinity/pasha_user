import { ChevronDown } from 'lucide-react';

/** List of questions that open and close. */
export function Accordion({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="divide-y divide-line">
      {items.map(({ title, text }) => (
        <details key={title} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
            {title}
            <ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="max-w-prose pb-4">{text}</p>
        </details>
      ))}
    </div>
  );
}
