import type { ReactNode } from 'react';
import { cn } from '@/utils';

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** Shared look of text inputs and selects. */
export const controlStyles =
  'min-h-10 w-full rounded-control border border-control bg-surface px-3 text-base text-ink placeholder:text-ink-soft aria-[invalid=true]:border-error';

/** Label, hint and error around any control. */
export function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cn('grid gap-1', className)}>
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="text-error" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-note`} className="text-sm font-medium text-error" data-field-error>
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-note`} className="text-sm text-ink-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
