import { UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCurrentUser } from '@/hooks/redux';
import { useNumber } from '@/hooks/useNumber';
import { cn } from '@/utils';
import { program } from '../data/program';

/** The player on top, then what friends of each tier have earned them. */
export function CommissionTiers() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const user = useCurrentUser();
  const rows = [
    { name: user?.username ?? user?.name ?? '', total: t('referral.total'), top: true },
    ...program.tiers.map(({ rate, total }, i) => ({
      name: t('referral.tier', { n: number(i + 1), rate: `${number(rate)}%` }),
      total: number(total),
      top: false,
    })),
  ];
  return (
    <ul className="relative grid max-w-3xl gap-5 before:absolute before:inset-y-0 before:left-5 before:w-0.5 before:bg-line md:gap-7 md:before:left-7">
      {rows.map(({ name, total, top }) => {
        const line = cn('h-0.5 shrink-0', top ? 'bg-brand' : 'bg-line');
        const box = cn(
          'grid min-h-14 min-w-0 place-items-center rounded px-2 text-center font-bold shadow-sm md:min-h-16',
          top ? 'bg-board text-brand' : 'bg-line'
        );
        return (
          <li key={name} className="relative flex items-center">
            <span
              className={cn(
                'grid size-10 shrink-0 place-items-center rounded-full md:size-14',
                top ? 'bg-black text-brand' : 'bg-line'
              )}
            >
              <UserRound className="size-5 fill-current md:size-6" aria-hidden="true" />
            </span>
            <span className={cn(line, 'w-3 md:w-10')} />
            <span className={cn(box, 'flex-1 break-words md:max-w-80')}>{name}</span>
            <span className={cn(line, 'w-2 md:w-4')} />
            <span className={cn(box, 'w-20 shrink-0 tabular-nums md:w-28')}>{total}</span>
            <span className={cn(line, 'grow max-md:hidden')} />
          </li>
        );
      })}
    </ul>
  );
}
