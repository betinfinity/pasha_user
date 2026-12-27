import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import './Field.css';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, ...rest }, ref) => {
    const id = useId();
    return (
      <div className="checkbox">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-note` : undefined}
          {...rest}
        />
        <label htmlFor={id}>{label}</label>
        {error && (
          <p id={`${id}-note`} className="field-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';
