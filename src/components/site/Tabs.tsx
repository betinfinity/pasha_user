import './Tabs.css';

interface TabsProps<T extends string> {
  label: string;
  items: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** A row of filter buttons. items: [{ value, label }] */
export function Tabs<T extends string>({ label, items, value, onChange }: TabsProps<T>) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
