import { PartyPopper } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import type { Draw } from '../data/lottery';
import { Digits } from './Digits';
import { mainPrizes } from './mainPrizes';
import { PrizeList } from './PrizeList';

export function LastDraw({ draw, matches }: { draw: Draw; matches: number }) {
  const { t } = useTranslation('site');
  const number = useNumber();
  return (
    <section className="grid gap-4">
      <div>
        <h2 className="text-lg md:text-xl">{t('lottery.last')}</h2>
        <p className="text-sm text-ink-soft">
          {t('lottery.draw', { date: draw.date, no: draw.no })}
        </p>
        <p className="text-sm text-ink-soft">{t('lottery.example')}</p>
      </div>
      <p className="flex items-center gap-4 rounded-panel border border-brand bg-brand/25 px-5 py-3 font-bold">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-on-brand">
          <PartyPopper className="size-6" aria-hidden="true" />
        </span>
        {t('lottery.matched', { n: number(matches) })}
      </p>
      <Card className="divide-y divide-line py-1 md:px-8">
        {mainPrizes.map(({ id, color }) => (
          <div key={id} className="flex flex-wrap items-center justify-between gap-3 py-4 md:py-6">
            <h3 className={`text-base ${color}`}>{t(`lottery.${id}`)}</h3>
            <Digits value={draw[id]} />
          </div>
        ))}
      </Card>
      {(['special', 'consolation'] as const).map((id) => (
        <Card key={id} className="md:p-8">
          <PrizeList id={id} numbers={draw[id]} />
        </Card>
      ))}
    </section>
  );
}
