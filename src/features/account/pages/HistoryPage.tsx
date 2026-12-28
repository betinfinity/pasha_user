import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { cn } from '@/utils';

const filters = ['all', 'added', 'spent'] as const;

export function HistoryPage() {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  const { player } = usePlayer();
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const rows = player.history.filter(
    (h) => filter === 'all' || (filter === 'added' ? h.amount > 0 : h.amount < 0)
  );
  const format = new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-IN`, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return (
    <>
      <h1 className="mb-4">{t('account.history')}</h1>
      <Tabs
        label={t('account.history')}
        value={filter}
        onChange={setFilter}
        items={filters.map((value) => ({ value, label: t(`history.filter.${value}`) }))}
      />
      {rows.length ? (
        <ul className="mt-4 divide-y divide-line">
          {rows.map(({ key, amount, at }, i) => (
            <li key={`${at}${i}`} className="flex items-baseline justify-between gap-4 py-3">
              <span>
                {t(`history.${key}`)}
                {at && (
                  <time dateTime={at} className="block text-sm text-ink-soft">
                    {format.format(new Date(at))}
                  </time>
                )}
              </span>
              <strong className={cn('tabular-nums', amount > 0 && 'text-success')}>
                {amount > 0 ? '+' : '−'}
                {number(Math.abs(amount))}
              </strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4">{t('history.none')}</p>
      )}
    </>
  );
}
