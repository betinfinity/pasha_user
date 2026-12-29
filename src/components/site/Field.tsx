import { useState, type ReactNode } from 'react';
import { HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  /** Longer explanation, opened with a question mark button beside the label. */
  help?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** Shared look of text inputs and selects. */
export const controlStyles =
  'min-h-10 w-full rounded-control border border-control bg-surface px-3 text-base text-ink placeholder:text-ink-soft aria-[invalid=true]:border-error';

/** Label, hint and error around any control. */
export function Field({ id, label, hint, help, error, required, className, children }: FieldProps) {
  const { t } = useTranslation('site');
  const [helpOpen, setHelpOpen] = useState(false);
  return (
    <div className={cn('grid gap-1', className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id}>
          {label}
          {required && (
            <span className="text-error" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </label>
        {help && (
          <button
            type="button"
            className="grid size-6 shrink-0 place-items-center rounded-full"
            onClick={() => setHelpOpen((open) => !open)}
            aria-expanded={helpOpen}
            aria-controls={`${id}-help`}
            aria-label={`${t('auth.help')}: ${label}`}
          >
            <HelpCircle className="size-6 fill-control text-surface" aria-hidden="true" />
          </button>
        )}
      </div>
      {help && (
        <p id={`${id}-help`} className="text-sm text-ink-soft" hidden={!helpOpen}>
          {help}
        </p>
      )}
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
