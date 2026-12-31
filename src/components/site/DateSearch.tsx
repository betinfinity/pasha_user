import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';
import { Button } from './Button';
import { controlStyles } from './Field';

/** Days as YYYY-MM-DD. An empty one means no limit. */
export interface DateRange {
  from: string;
  to: string;
}
const everything: DateRange = { from: '', to: '' };

/** Is this moment inside the range, in the player's own time zone? */
export function inRange(at: string | null, { from, to }: DateRange) {
  if (!from && !to) return true;
  if (!at) return false;
  const day = new Date(at).toLocaleDateString('en-CA');
  return (!from || day >= from) && (!to || day <= to);
}

/** Two dates and a search button. Dates in the wrong order are swapped. */
export function DateSearch({ onSearch }: { onSearch: (range: DateRange) => void }) {
  const { t } = useTranslation('site');
  const [range, setRange] = useState(everything);
  const search = (next: DateRange) => {
    const inOrder =
      next.from && next.to && next.from > next.to ? { from: next.to, to: next.from } : next;
    setRange(inOrder);
    onSearch(inOrder);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    search(range);
  };
  return (
    <form onSubmit={submit} role="search" aria-label={t('common.searchDate')}>
      <p className="mb-3 font-medium">{t('common.searchDate')}</p>
      <div className="flex flex-wrap gap-3">
        {(['from', 'to'] as const).map((end) => (
          <input
            key={end}
            type="date"
            aria-label={t(`common.${end}`)}
            className={cn(controlStyles, 'min-h-11 min-w-40 flex-1 sm:max-w-64')}
            value={range[end]}
            onChange={(e) => setRange({ ...range, [end]: e.target.value })}
          />
        ))}
        <Button type="submit" variant="accent" className="max-sm:w-full sm:min-w-36">
          {t('common.search')}
        </Button>
        {(range.from || range.to) && (
          <Button variant="quiet" className="px-2" onClick={() => search(everything)}>
            {t('common.clear')}
          </Button>
        )}
      </div>
    </form>
  );
}
