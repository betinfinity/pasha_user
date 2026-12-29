import { forwardRef, useId, type ReactNode, type SelectHTMLAttributes } from 'react';
import { controlStyles, Field } from './Field';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  /** Shown left of the box, such as a flag. */
  before?: ReactNode;
  options: { value: string; label: string }[];
}

/** Drop-down that works with React Hook Form's register(). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, before, required, options, className, ...rest }, ref) => {
    const id = useId();
    return (
      <Field
        id={id}
        label={label}
        hint={hint}
        error={error}
        required={required}
        className={className}
      >
        <div className="flex items-center gap-2">
          {before}
          <select
            ref={ref}
            id={id}
            className={controlStyles}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${id}-note` : undefined}
            {...rest}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </Field>
    );
  }
);
Select.displayName = 'Select';
