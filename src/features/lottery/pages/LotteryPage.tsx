import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Card } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useNumber } from '@/hooks/useNumber';
import { today, usePlayer } from '@/hooks/usePlayer';

const prizes = [
  { id: 'first', coins: 1000 },
  { id: 'second', coins: 400 },
  { id: 'third', coins: 150 },
  { id: 'special', coins: 75 },
  { id: 'consolation', coins: 15 },
];
// Example numbers. Replace with the draw results from the API.
const results = {
  main: [
    { id: 'first', digits: '4821' },
    { id: 'second', digits: '0937' },
    { id: 'third', digits: '6150' },
  ],
  more: [
    { id: 'special', digits: ['1184', '2706', '3359', '5542', '9018'] },
    { id: 'consolation', digits: ['0263', '4475', '6891', '7320', '8647'] },
  ],
};

/** Always the same four digits for one player on one day. */
function ticketNumber(seed: string) {
  let hash = 7;
  for (const c of seed) hash = (hash * 31 + c.charCodeAt(0)) % 1_000_003;
  return String(hash % 10000).padStart(4, '0');
}
function secondsToMidnight() {
  const end = new Date();
  end.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((end.getTime() - Date.now()) / 1000));
}

export function LotteryPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record, playerId, signedIn } = usePlayer();
  const [left, setLeft] = useState(secondsToMidnight);
  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsToMidnight()), 1000);
    return () => clearInterval(timer);
  }, []);
  const claim = `ticket:${today()}`;
  const ticket = signedIn && player.claimed.includes(claim) && ticketNumber(`${playerId}${claim}`);
  const clock = [
    { unit: 'hours', value: Math.floor(left / 3600) },
    { unit: 'minutes', value: Math.floor(left / 60) % 60 },
    { unit: 'seconds', value: left % 60 },
  ];

  return (
    <div className="wrap section grid gap-8">
      <h1>{t('lottery.title')}</h1>
      <Card className="grid gap-8 md:grid-cols-2 md:p-6">
        <div>
          <img src={IMAGES.pages.ticket} alt="" className="mb-3 h-36 w-auto" />
          <p className="mb-4 font-bold">{t('lottery.intro')}</p>
          <ul className="flex flex-wrap gap-2">
            {prizes.map(({ id, coins }) => (
              <li key={id} className="min-w-28 rounded-lg bg-brand/25 px-3 py-2">
                <span className="block text-xs">{t(`lottery.${id}`)}</span>
                <strong>{t('levels.coins', { coins: number(coins) })}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-3 border-line md:border-l md:pl-8">
          <h2 className="text-xl md:text-xl">{t('lottery.closes')}</h2>
          <div className="flex gap-3" role="timer">
            {clock.map(({ unit, value }) => (
              <p key={unit} className="text-center text-xs">
                <strong className="mb-1 grid h-14 w-16 place-items-center rounded bg-sunk text-3xl tabular-nums text-link">
                  {number(value)}
                </strong>
                {t(`lottery.${unit}`)}
              </p>
            ))}
          </div>
          <h2 className="mt-3 border-t border-line pt-4 text-xl md:text-xl">
            {t('lottery.yours')}
          </h2>
          {ticket ? (
            <Digits value={ticket} />
          ) : (
            <>
              <p>{t(signedIn ? 'lottery.none' : 'lottery.login')}</p>
              <AuthButtons />
              {signedIn && (
                <Button
                  className="justify-self-start"
                  onClick={() => record({ key: 'ticket', claim })}
                >
                  {t('lottery.get')}
                </Button>
              )}
            </>
          )}
        </div>
      </Card>
      <section>
        <h2>{t('lottery.results')}</h2>
        <p className="mb-4 text-ink-soft">{t('lottery.example')}</p>
        <Card className="divide-y divide-line py-1">
          {results.main.map(({ id, digits }) => (
            <div key={id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <h3 className="text-base">{t(`lottery.${id}`)}</h3>
              <Digits value={digits} />
            </div>
          ))}
          {results.more.map(({ id, digits }) => (
            <div key={id} className="py-4">
              <h3 className="mb-3 text-base">{t(`lottery.${id}`)}</h3>
              <ul className="flex flex-wrap gap-2">
                {digits.map((d) => (
                  <li key={d} className="rounded bg-sunk px-4 py-2 font-bold tabular-nums">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}

function Digits({ value }: { value: string }) {
  return (
    <p className="flex gap-1.5">
      <span className="sr-only">{value}</span>
      {[...value].map((d, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="grid h-12 w-10 place-items-center rounded bg-brand/25 text-xl font-bold"
        >
          {d}
        </span>
      ))}
    </p>
  );
}
