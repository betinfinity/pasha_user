import { forwardRef, useId, useState, type InputHTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';
import { Field } from './Field';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

/** Text input that works with React Hook Form's register(). type="password" gets a show/hide button. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, type = 'text', ...rest }, ref) => {
    const id = useId();
    const { t } = useTranslation('site');
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';
    const input = (
      <input
        ref={ref}
        id={id}
        className="control"
        type={isPassword && visible ? 'text' : type}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        {...rest}
      />
    );
    return (
      <Field id={id} label={label} hint={hint} error={error}>
        {isPassword ? (
          <div className="control-wrap">
            {input}
            <button type="button" className="control-action" onClick={() => setVisible((v) => !v)}>
              {t(visible ? 'auth.hide' : 'auth.show')}
              <span className="sr-only"> {label}</span>
            </button>
          </div>
        ) : (
          input
        )}
      </Field>
    );
  }
);
Input.displayName = 'Input';
