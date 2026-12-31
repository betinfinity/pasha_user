import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/utils';

/** One line of a table: a value for each column key. */
export type Row = Record<string, string | number | null>;
export interface Column {
  key: string;
  label: string;
  /** Adds an arrow to sort by this column. */
  sortable?: boolean;
  render?: (value: Row[string] | undefined) => ReactNode;
}

const compare = (a: Row[string] | undefined, b: Row[string] | undefined) =>
  typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a ?? '').localeCompare(String(b ?? ''));

/** Table that scrolls sideways on small screens. Newest or highest first until a header is pressed. */
export function DataTable({
  label,
  columns,
  rows,
}: {
  label: string;
  columns: Column[];
  rows: Row[];
}) {
  const { t } = useTranslation('site');
  const [sort, setSort] = useState({ key: columns.find((c) => c.sortable)?.key, up: false });
  const sorted = sort.key
    ? [...rows].sort((a, b) => compare(a[sort.key ?? ''], b[sort.key ?? '']) * (sort.up ? 1 : -1))
    : rows;
  return (
    <div className="overflow-x-auto rounded-control" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[40rem] text-left">
        <thead className="bg-sunk">
          <tr>
            {columns.map(({ key, label: name, sortable }) => (
              <th
                key={key}
                scope="col"
                className="p-3 font-bold"
                aria-sort={sort.key === key ? (sort.up ? 'ascending' : 'descending') : undefined}
              >
                {sortable ? (
                  <button
                    type="button"
                    className="flex items-center gap-1 text-left"
                    onClick={() => setSort({ key, up: sort.key === key && !sort.up })}
                  >
                    {name}
                    <ChevronDown
                      className={cn('size-4', sort.key === key && sort.up && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  name
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {sorted.map((row, i) => (
            <tr key={i}>
              {columns.map(({ key, render }) => (
                <td key={key} className="p-3 tabular-nums">
                  {render ? render(row[key]) : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <p className="p-4 text-center font-medium text-ink-soft">{t('common.noData')}</p>
      )}
    </div>
  );
}
