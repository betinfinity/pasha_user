import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils';

const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 text-center font-bold leading-tight no-underline transition-colors aria-disabled:cursor-progress aria-disabled:opacity-75 disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-soft',
  {
    variants: {
      variant: {
        primary: 'bg-brand text-on-brand hover:bg-brand-hover',
        accent: 'bg-accent text-on-accent hover:bg-accent-hover',
        secondary: 'border border-control bg-surface text-ink hover:bg-sunk',
        quiet: 'text-ink hover:underline',
      },
      size: {
        s: 'min-h-10 rounded-lg px-4 text-sm',
        m: 'min-h-11 rounded-control px-6 text-base',
        l: 'min-h-[3.125rem] rounded-control px-6 text-base',
      },
      block: { true: 'w-full' },
    },
    defaultVariants: { variant: 'primary', size: 'm' },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  /** Renders a link instead of a button. */
  to?: string;
  /** Router state for `to`, such as { from: '/vip' }. */
  state?: unknown;
  loading?: boolean;
}

export function Button({
  variant,
  size,
  block,
  to,
  state,
  loading = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(buttonStyles({ variant, size, block }), className);
  if (to)
    return (
      <Link to={to} state={state} className={classes}>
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
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
