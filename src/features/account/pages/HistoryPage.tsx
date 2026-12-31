import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  DataTable,
  DateSearch,
  inRange,
  Tabs,
  type Column,
  type DateRange,
  type Row,
} from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { AccountPanel } from '../components/AccountPanel';
import { historyColumns, historyTypes, type HistoryType } from '../data/history';

export function HistoryPage() {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  const { player } = usePlayer();
  const [type, setType] = useState<HistoryType>('deposit');
  const [range, setRange] = useState<DateRange>({ from: '', to: '' });
  const format = new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-IN`, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  // Coins added are bonuses and coins spent are redeemed items.
  // TODO(T-17): load the other types from the API
  const rows: Record<HistoryType, Row[]> = {
    deposit: [],
    withdrawal: [],
    transfer: [],
    turnover: [],
    bet: [],
    freeSpin: [],
    bonus: player.history
      .filter((h) => h.amount > 0)
      .map((h) => ({ date: h.at, bonus: t(`history.${h.key}`), coins: h.amount })),
    redeem: player.history
      .filter((h) => h.amount < 0)
      .map((h) => ({ date: h.at, item: t(`history.${h.key}`), coins: h.amount })),
  };
  const columns = historyColumns[type].map((key): Column => {
    const column = { key, label: t(`columns.${key}`) };
    if (key === 'date')
      return {
        ...column,
        sortable: true,
        render: (at) => (at ? format.format(new Date(at)) : '–'),
      };
    if (key === 'coins') return { ...column, render: (n) => number(Number(n)) };
    return column;
  });
  return (
    <AccountPanel title={t('account.history')}>
      <p className="mb-3 font-medium">{t('history.type')}</p>
      <Tabs
        look="plain"
        label={t('history.type')}
        value={type}
        onChange={setType}
        items={historyTypes.map((value) => ({ value, label: t(`history.types.${value}`) }))}
      />
      <hr className="-mx-5 my-6 border-line md:-mx-8" />
      <DateSearch onSearch={setRange} />
      <div className="mt-6">
        <DataTable
          key={type}
          label={t(`history.types.${type}`)}
          columns={columns}
          rows={rows[type].filter((row) => inRange(row.date as string | null, range))}
        />
      </div>
    </AccountPanel>
  );
}
