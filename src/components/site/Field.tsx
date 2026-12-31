import { useState, type ReactNode } from 'react';
import { HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  /** Longer explanation behind a question mark button. */
  help?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** Shared look of text inputs and selects. */
export const controlStyles =
  'min-h-10 w-full rounded-control border border-control bg-surface px-3 text-base text-ink placeholder:text-ink-soft aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-error aria-[invalid=true]:border-error disabled:border-line disabled:bg-sunk disabled:font-medium [&[readonly]]:border-line';

/** Label, hint and error around any control. */
export function Field({ id, label, hint, help, error, required, className, children }: FieldProps) {
  const { t } = useTranslation('site');
  const [helpOpen, setHelpOpen] = useState(false);
  const labelText = (
    <label htmlFor={id}>
      {label}
      {required && (
        <span className="text-error" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  );
  return (
    <div className={cn('grid gap-1', className)}>
      {help ? (
        <div className="flex items-center justify-between gap-2">
          {labelText}
          <button
            type="button"
            className="grid size-8 place-items-center rounded-full"
            aria-label={t('common.help', { label })}
            aria-expanded={helpOpen}
            onClick={() => setHelpOpen((open) => !open)}
          >
            <HelpCircle className="size-6 fill-ink text-surface" aria-hidden="true" />
          </button>
        </div>
      ) : (
        labelText
      )}
      {helpOpen && <p className="text-sm text-ink-soft">{help}</p>}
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
