import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, ...rest }, ref) => {
    const id = useId();
    return (
      <div className="grid grid-cols-[auto_1fr] items-start gap-x-3">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="mt-0.5 size-5 accent-brand"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-note` : undefined}
          {...rest}
        />
        <label htmlFor={id}>{label}</label>
        {error && (
          <p
            id={`${id}-note`}
            className="col-start-2 text-sm font-medium text-error"
            data-field-error
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';
