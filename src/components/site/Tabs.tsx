import { cn } from '@/utils';

const looks = {
  pill: { row: 'flex flex-wrap gap-2', item: 'rounded-full bg-sunk text-ink hover:bg-line' },
  plain: {
    row: 'grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4',
    item: 'rounded-control text-ink-soft hover:bg-sunk',
  },
};

interface TabsProps<T extends string> {
  label: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** plain: columns without a background, for choosing what a page shows. */
  look?: keyof typeof looks;
}

/** A row of filter buttons. items: [{ value, label }] */
export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
  look = 'pill',
}: TabsProps<T>) {
  return (
    <div className={looks[look].row} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
          className={cn(
            'min-h-10 px-4 text-sm font-medium aria-pressed:bg-brand aria-pressed:font-bold aria-pressed:text-on-brand',
            looks[look].item
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
