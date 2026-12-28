import { forwardRef, useId, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';
import { controlStyles, Field } from './Field';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/** Text input that works with React Hook Form's register(). type="password" gets a show/hide button. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, type = 'text', required, className, ...rest }, ref) => {
    const id = useId();
    const { t } = useTranslation('site');
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';
    const Icon = visible ? EyeOff : Eye;
    return (
      <Field
        id={id}
        label={label}
        hint={hint}
        error={error}
        required={required}
        className={className}
      >
        <div className="relative">
          <input
            ref={ref}
            id={id}
            className={cn(controlStyles, isPassword && 'pr-12')}
            type={isPassword && visible ? 'text' : type}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${id}-note` : undefined}
            {...rest}
          />
          {isPassword && (
            <button
              type="button"
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-control"
              onClick={() => setVisible((v) => !v)}
              aria-label={`${t(visible ? 'auth.hide' : 'auth.show')} ${label}`}
            >
              <Icon className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </Field>
    );
  }
);
Input.displayName = 'Input';
