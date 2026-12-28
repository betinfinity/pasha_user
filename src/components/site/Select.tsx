import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { controlStyles, Field } from './Field';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  options: { value: string; label: string }[];
}

/** Drop-down that works with React Hook Form's register(). */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, required, options, className, ...rest }, ref) => {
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
      </Field>
    );
  }
);
Select.displayName = 'Select';
