import type { ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet';
  size?: 's' | 'm';
  /** Renders a link instead of a button. */
  to?: string;
  loading?: boolean;
  block?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'm',
  to,
  loading = false,
  block = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn('btn', `btn-${variant}`, `btn-${size}`, block && 'btn-block', className);
  if (to)
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  return (
    <button
      type="button"
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      {...rest}
    >
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
