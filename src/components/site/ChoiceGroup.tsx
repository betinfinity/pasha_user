import { useId } from 'react';
import { cn } from '@/utils';

interface Choice<T extends string> {
  value: T;
  label: string;
  /** Picture shown instead of the label. */
  image?: string;
  /** Small label on the corner, such as +3%. */
  tag?: string;
}
interface ChoiceGroupProps<T extends string> {
  label: string;
  hideLabel?: boolean;
  required?: boolean;
  items: Choice<T>[];
  /** Empty when nothing is chosen. */
  value: T | '';
  onChange: (value: T) => void;
  /** logo: picture tiles. outline: small boxes. solid: grey blocks, yellow when chosen. */
  look: keyof typeof looks;
}

const looks = {
  // Logos are drawn for a light background, so these tiles stay light in the dark theme
  logo: {
    row: 'flex max-w-lg flex-wrap gap-3 md:gap-4',
    tile: 'h-20 w-28 rounded-2xl border-[3px] border-[#bdbdbd] bg-[#f4f4f4] p-1 peer-checked:border-brand peer-checked:bg-white',
  },
  outline: {
    row: 'flex flex-wrap gap-x-3 gap-y-4 pt-2',
    tile: 'min-h-11 rounded border border-control px-4 font-bold peer-checked:border-brand peer-checked:ring-1 peer-checked:ring-brand',
  },
  solid: {
    row: 'grid max-w-2xl grid-cols-2 gap-x-5 gap-y-3 pt-2 sm:grid-cols-3',
    tile: 'min-h-11 rounded bg-sunk font-bold text-ink-soft peer-checked:bg-brand peer-checked:text-on-brand',
  },
};

/** Choose one from a set of tiles. Native radio buttons underneath, so arrow keys work. */
export function ChoiceGroup<T extends string>({
  label,
  hideLabel,
  required,
  items,
  value,
  onChange,
  look,
}: ChoiceGroupProps<T>) {
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className={cn('mb-3', hideLabel && 'sr-only')}>
        {label}
        {required && (
          <span className="text-error" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </legend>
      <div className={looks[look].row}>
        {items.map((item) => (
          <label key={item.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              className="peer sr-only"
              checked={item.value === value}
              required={required}
              onChange={() => onChange(item.value)}
            />
            <span
              className={cn(
                'grid place-items-center peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-link',
                looks[look].tile
              )}
            >
              {item.image ? (
                <img src={item.image} alt={item.label} className="max-h-full max-w-full" />
              ) : (
                item.label
              )}
            </span>
            {item.tag && (
              <span className="absolute -right-2 -top-2 rounded bg-[#e0c400] px-2 text-xs font-bold leading-5 text-black">
                {item.tag}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
