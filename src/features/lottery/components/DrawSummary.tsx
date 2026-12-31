import { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/site';
import { useMoney } from '@/hooks/useMoney';
import { useNumber } from '@/hooks/useNumber';
import { draws, prizes } from '../data/lottery';

function secondsToMidnight() {
  const end = new Date();
  end.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((end.getTime() - Date.now()) / 1000));
}

/** Top card: ticket, prizes, countdown and the player's number of tickets. */
export function DrawSummary({ active }: { active: number }) {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  const money = useMoney();
  const twoDigits = new Intl.NumberFormat(`${i18n.resolvedLanguage}-IN`, {
    minimumIntegerDigits: 2,
  });
  const [left, setLeft] = useState(secondsToMidnight);
  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsToMidnight()), 1000);
    return () => clearInterval(timer);
  }, []);
  const clock = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60];
  const label = 'text-base font-bold uppercase md:text-lg';
  return (
    <Card className="grid gap-6 md:grid-cols-2 md:p-8">
      <div className="min-w-0">
        <p className="mb-3 text-sm font-medium text-ink-soft">{t('lottery.daily')}</p>
        <div className="relative mb-4 grid h-32 max-w-80 place-content-center overflow-hidden rounded-xl bg-[repeating-linear-gradient(115deg,#ffce01_0_10px,#ffd93d_10px_20px)] text-center text-black before:absolute before:-left-3 before:top-1/2 before:size-7 before:-translate-y-1/2 before:rounded-full before:bg-surface after:absolute after:-right-3 after:top-1/2 after:size-7 after:-translate-y-1/2 after:rounded-full after:bg-surface">
          <span className="text-6xl font-black leading-none tracking-tight">
            {t('lottery.free')}
          </span>
          <span className="font-bold">{t('lottery.ticketName')}</span>
        </div>
        <p className="mb-4 font-bold">{t('lottery.intro')}</p>
        <ul className="flex flex-wrap gap-2.5">
          {prizes.map(({ id, amount }) => (
            <li key={id} className="min-w-36 rounded-lg bg-brand/25 px-3 py-2.5">
              <span className="block text-xs">
                {t('lottery.upTo', { prize: t(`lottery.${id}`) })}
              </span>
              <strong className="tabular-nums">{money(amount)}</strong>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid content-start gap-4 border-line md:border-l md:pl-10">
        <p className="text-right text-sm font-medium text-ink-soft max-md:hidden">
          #{draws[0].no + 1}
        </p>
        <h2 className={label}>{t('lottery.closes')}</h2>
        <div className="flex items-center gap-3 text-2xl font-bold" role="timer">
          {clock.map((value, i) => (
            <Fragment key={i}>
              {i > 0 && <span aria-hidden="true">:</span>}
              <span className="grid h-16 w-20 place-items-center rounded bg-sunk text-4xl tabular-nums text-link">
                {twoDigits.format(value)}
              </span>
            </Fragment>
          ))}
        </div>
        <hr className="mt-3 border-line" />
        <h2 className={label}>{t('lottery.active')}</h2>
        <p className="text-4xl font-bold text-[#946300] dark:text-brand">{number(active)}</p>
      </div>
    </Card>
  );
}
