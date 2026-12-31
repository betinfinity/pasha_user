import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';

/** Numbered grid of the Special or Consolation numbers. */
export function PrizeList({ id, numbers }: { id: 'special' | 'consolation'; numbers: string[] }) {
  const { t } = useTranslation('site');
  const number = useNumber();
  return (
    <>
      <h3 className="mb-4 flex items-center gap-4 text-base">
        {t(`lottery.${id}`)}
        <span className="rounded-full bg-sunk px-3 py-0.5 text-sm text-ink-soft">
          x{number(numbers.length)}
        </span>
      </h3>
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {numbers.map((value, i) => (
          <li
            key={value}
            className="flex min-h-14 items-center gap-4 rounded-lg bg-brand/15 px-4 md:min-h-16 xl:gap-10"
          >
            <span className="text-xs text-ink-soft" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <strong className="text-lg tracking-widest">{value}</strong>
          </li>
        ))}
      </ol>
    </>
  );
}
