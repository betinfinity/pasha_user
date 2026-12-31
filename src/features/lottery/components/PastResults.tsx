import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import type { Draw } from '../data/lottery';
import { mainPrizes } from './mainPrizes';
import { PrizeList } from './PrizeList';

const arrow = 'grid size-10 place-items-center rounded-lg hover:bg-sunk disabled:opacity-40';

/** Older draws, one at a time. */
export function PastResults({
  draws,
  matches,
}: {
  draws: Draw[];
  matches: (draw: Draw) => number;
}) {
  const { t } = useTranslation('site');
  const number = useNumber();
  const [index, setIndex] = useState(0);
  const draw = draws[index];
  if (!draw) return null;
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <h2 className="text-lg md:text-xl">{t('lottery.past')}</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className={arrow}
            aria-label={t('lottery.newer')}
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <select
            className="min-h-10 rounded-lg border-r-8 border-transparent bg-line pl-3 text-sm font-bold text-ink"
            aria-label={t('lottery.chooseDraw')}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {draws.map(({ no, date }, i) => (
              <option key={no} value={i}>
                {date} | {no}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={arrow}
            aria-label={t('lottery.older')}
            disabled={index === draws.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-bold">
          {draw.date}
          <span className="block text-sm font-normal text-ink-soft">#{draw.no}</span>
        </p>
        <dl className="flex flex-wrap gap-3 md:gap-6">
          {mainPrizes.map(({ id, color }) => (
            <div key={id}>
              <dt className={`text-sm font-bold ${color}`}>{t(`lottery.${id}`)}</dt>
              <dd className="mt-1 min-w-24 rounded-lg bg-brand/15 px-4 py-2 text-center text-lg font-bold tracking-widest md:min-w-36">
                {draw[id]}
              </dd>
            </div>
          ))}
        </dl>
        <p className="rounded-full bg-brand/40 px-4 py-1.5 text-sm font-bold">
          {t('lottery.match', { n: number(matches(draw)) })}
        </p>
      </div>
      <div className="grid gap-4 rounded-lg bg-sunk p-3 md:p-5">
        {(['special', 'consolation'] as const).map((id) => (
          <Card key={id} className="border border-brand">
            <PrizeList id={id} numbers={draw[id]} />
          </Card>
        ))}
      </div>
    </Card>
  );
}
