import { Trans } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import { tickerNames } from '../data/lottery';

/** Dark strip of recent tickets moving sideways. Stops on hover, and for people who prefer less motion. */
export function TicketTicker() {
  const number = useNumber();
  return (
    <div className="overflow-hidden rounded-full bg-board py-2 text-sm font-medium text-board-ink">
      <ul className="flex w-max animate-ticker hover:[animation-play-state:paused] motion-reduce:animate-none">
        {/* Repeated so the strip has no gap: the second half is where the first one started */}
        {Array.from({ length: 4 }, () => tickerNames)
          .flat()
          .map((name, i) => (
            <li key={i} className="px-9" aria-hidden={i >= tickerNames.length}>
              <Trans
                ns="site"
                i18nKey="lottery.got"
                values={{ name, n: number(1) }}
                components={{ b: <b className="text-brand" /> }}
              />
            </li>
          ))}
      </ul>
    </div>
  );
}
