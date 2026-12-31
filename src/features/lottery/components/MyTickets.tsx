import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Tabs } from '@/components/site';
import type { useTickets } from '../hooks/useTickets';
import { Digits } from './Digits';

const tabs = ['active', 'past'] as const;

export function MyTickets({ tickets }: { tickets: ReturnType<typeof useTickets> }) {
  const { t } = useTranslation('site');
  const { signedIn, takeFree } = tickets;
  const [tab, setTab] = useState<(typeof tabs)[number]>('active');
  const shown = tickets[tab];
  return (
    <section className="grid gap-4">
      <h2 className="text-lg md:text-xl">{t('lottery.mine')}</h2>
      <Tabs
        label={t('lottery.mine')}
        value={tab}
        onChange={setTab}
        items={tabs.map((value) => ({ value, label: t(`lottery.tabs.${value}`) }))}
      />
      <div className="grid min-h-40 place-content-center justify-items-center gap-3 rounded-panel border border-dashed border-ink-soft p-5 text-center">
        {shown.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-6">
            {shown.map(({ date, number }) => (
              <li key={date} className="grid gap-1 text-sm">
                <Digits value={number} />
                {date}
              </li>
            ))}
          </ul>
        )}
        {!shown.length && tab === 'past' && <p>{t('lottery.noPast')}</p>}
        {!shown.length && tab === 'active' && (
          <>
            <p className="font-medium text-ink-soft">
              {signedIn ? t('lottery.emptyTitle') : t('lottery.login')}
              {signedIn && <br />}
              {signedIn && t('lottery.emptyText')}
            </p>
            <AuthButtons />
            {signedIn && takeFree && (
              <Button size="s" onClick={takeFree}>
                {t('lottery.get')}
              </Button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
