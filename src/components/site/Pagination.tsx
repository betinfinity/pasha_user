import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';

interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

const cell =
  'grid size-10 place-items-center border-l border-line first:border-0 hover:bg-sunk disabled:opacity-40 aria-[current=page]:bg-board aria-[current=page]:text-board-ink';

/** Page numbers, starting at 1. Shows nothing when there is only one page. */
export function Pagination({ page, pages, onChange }: PaginationProps) {
  const { t } = useTranslation('site');
  const number = useNumber();
  if (pages < 2) return null;
  return (
    <nav className="mt-10 flex justify-center" aria-label={t('browse.pages')}>
      <div className="flex flex-wrap overflow-hidden rounded-lg border border-line font-medium">
        <button
          type="button"
          className={cell}
          aria-label={t('browse.prev')}
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            className={cell}
            aria-label={t('browse.page', { n: number(n) })}
            aria-current={n === page ? 'page' : undefined}
            onClick={() => onChange(n)}
          >
            {number(n)}
          </button>
        ))}
        <button
          type="button"
          className={cell}
          aria-label={t('browse.next')}
          disabled={page === pages}
          onClick={() => onChange(page + 1)}
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
