import { forwardRef, useId, type ReactNode, type SelectHTMLAttributes } from 'react';
import { controlStyles, Field } from './Field';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  help?: string;
  error?: string;
  /** Shown beside the list, such as a flag. */
  before?: ReactNode;
  options: { value: string; label: string }[];
}

/** Drop-down that works with React Hook Form's register(). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, help, error, before, required, options, className, ...rest }, ref) => {
    const id = useId();
    return (
      <Field
        id={id}
        label={label}
        hint={hint}
        help={help}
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
