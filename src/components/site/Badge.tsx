import type { ReactNode } from 'react';
import { cn } from '@/utils';

const tones = {
  brand: 'bg-brand text-on-brand',
  accent: 'bg-accent text-on-accent',
  new: 'bg-success text-surface',
  hot: 'bg-[#c62828] text-white',
  live: 'bg-[#c62828] text-white',
};

/** Small label such as Live or New. */
export function Badge({
  tone = 'brand',
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span className={cn('inline-block rounded px-2 py-0.5 text-xs font-bold', tones[tone])}>
      {children}
    </span>
  );
}
