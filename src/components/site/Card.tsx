import type { HTMLAttributes } from 'react';
import { cn } from '@/utils';

/** White panel. Add spacing with className. */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('rounded-panel bg-surface p-5 text-ink shadow-sm', className)} {...rest} />
  );
}
