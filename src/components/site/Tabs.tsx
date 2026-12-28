interface TabsProps<T extends string> {
  label: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** A row of filter buttons. items: [{ value, label }] */
export function Tabs<T extends string>({ label, items, value, onChange }: TabsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
          className="min-h-10 rounded-full bg-sunk px-4 text-sm font-medium text-ink hover:bg-line aria-pressed:bg-brand aria-pressed:font-bold aria-pressed:text-on-brand"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
