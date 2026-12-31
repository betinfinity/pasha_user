import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card } from '@/components/site';
import { useMoney } from '@/hooks/useMoney';
import { useNumber } from '@/hooks/useNumber';
import { earning, winnings } from '../data/lottery';

/** How deposits earn tickets, and what the player has won. */
export function TicketStats({ active, lastWinning }: { active: number; lastWinning: number }) {
  const { t } = useTranslation('site');
  const number = useNumber();
  const money = useMoney();
  const stats: { key: string; value: ReactNode; className?: string }[] = [
    { key: 'winnings', value: money(winnings.ready) },
    { key: 'lifetime', value: money(winnings.lifetime) },
    {
      key: 'activeCount',
      value: number(active),
      className: 'text-[#946300] dark:text-brand',
    },
    { key: 'lastWinning', value: number(lastWinning) },
  ];
  return (
    <div className="grid gap-4">
      <Card className="border border-line">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg">{t('lottery.earnTitle')}</h3>
            <p className="text-ink-soft">
              {t('lottery.earnText', {
                amount: money(earning.deposit),
                n: number(earning.tickets),
              })}
            </p>
          </div>
          <strong className="grid size-14 shrink-0 place-items-center rounded-lg bg-brand/25 text-2xl text-[#946300] dark:text-brand">
            +{number(earning.tickets)}
          </strong>
        </div>
        <div
          role="progressbar"
          aria-label={t('lottery.earnTitle')}
          aria-valuenow={earning.done}
          aria-valuemin={0}
          aria-valuemax={earning.deposit}
          className="mb-2 h-2.5 overflow-hidden rounded-full bg-line"
        >
          <div
            className="h-full bg-brand"
            style={{ width: `${(earning.done / earning.deposit) * 100}%` }}
          />
        </div>
        <p className="text-sm font-medium tabular-nums">
          {money(earning.done)} / {money(earning.deposit)}
        </p>
      </Card>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ key, value, className }) => (
          <li key={key}>
            <Card className="flex h-full min-h-28 items-center justify-between gap-3 border border-line">
              <div>
                <p className="mb-1 text-sm font-medium">{t(`lottery.${key}`)}</p>
                <p className={`text-2xl tabular-nums ${className ?? ''}`}>{value}</p>
              </div>
              {key === 'winnings' && (
                // TODO(T-15): pay out through the API
                <Button size="s" className="min-w-28" disabled={!winnings.ready}>
                  {t('lottery.claim')}
                </Button>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
