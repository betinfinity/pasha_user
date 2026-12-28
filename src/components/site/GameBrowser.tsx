import { useId, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { Button } from './Button';
import { GameGrid, type GameGridItem } from './GameGrid';
import { Pagination } from './Pagination';

const PAGE_SIZE = 20;
const sorts = ['popular', 'az', 'za'] as const;

interface GameBrowserProps {
  banner: { image: string; title: string; subtitle: string; text: string };
  /** Pill buttons under the banner. The one for the current address is highlighted. */
  filters: { to: string; label: string; image?: string }[];
  items: GameGridItem[];
}

/**
 * Whole page for a list of games: banner, pill buttons, sort, search, cards and page numbers.
 * Give it a `key` that changes with the list, so search and page number start fresh.
 */
export function GameBrowser({ banner, filters, items }: GameBrowserProps) {
  const { t, i18n } = useTranslation('site');
  const id = useId();
  const top = useRef<HTMLDivElement>(null);
  const [sort, setSort] = useState<string>('popular');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const needle = query.trim().toLowerCase();
  const found = items.filter((item) => item.title.toLowerCase().includes(needle));
  if (sort !== 'popular') {
    found.sort((a, b) => a.title.localeCompare(b.title, i18n.resolvedLanguage));
    if (sort === 'za') found.reverse();
  }
  const search = (text: string) => {
    setQuery(text);
    setPage(1);
  };

  return (
    <div className="grow bg-surface pb-12">
      <header className="relative flex min-h-48 overflow-hidden bg-board-deep text-board-ink md:min-h-[clamp(16rem,21.6vw,34rem)]">
        <img
          src={banner.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent md:hidden" />
        <div className="relative grid w-3/4 content-center gap-2 p-4 [text-shadow:0_1px_4px_#000] md:w-1/2 md:px-10">
          <h1>{banner.title}</h1>
          <p className="font-bold md:text-xl">{banner.subtitle}</p>
          <p className="text-sm font-medium">{banner.text}</p>
        </div>
      </header>

      <div className="wrap mt-6">
        <nav className="rounded bg-sunk p-3" aria-label={t('browse.filters')}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
            {filters.map(({ to, label, image }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-brand bg-surface px-3 text-center text-sm font-medium leading-tight text-ink no-underline hover:bg-brand/25 aria-[current=page]:bg-brand aria-[current=page]:text-on-brand"
                >
                  {image && (
                    <img src={image} alt="" className="size-7 shrink-0 rounded-full bg-white p-1" />
                  )}
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div ref={top} className="mb-6 mt-8 grid scroll-mt-40 gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <label htmlFor={`${id}-sort`} className="font-medium">
              {t('browse.sort')}
            </label>
            <select
              id={`${id}-sort`}
              className="min-h-11 w-full max-w-80 rounded-full border border-control bg-surface px-4 text-ink sm:w-80"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              {sorts.map((s) => (
                <option key={s} value={s}>
                  {t(`browse.${s}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="relative max-w-[34rem]">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-soft"
              aria-hidden="true"
            />
            <input
              type="search"
              list={`${id}-names`}
              className="min-h-11 w-full rounded-full border border-control bg-surface pl-12 pr-4 text-ink placeholder:text-ink-soft"
              aria-label={t('games.search')}
              placeholder={t('games.search')}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <datalist id={`${id}-names`}>
              {items.map((item) => (
                <option key={item.id} value={item.title} />
              ))}
            </datalist>
          </div>
        </div>

        {found.length ? (
          <GameGrid shape="square" items={found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} />
        ) : (
          <div className="grid justify-items-start gap-4 rounded-panel bg-sunk p-5">
            <p>{t('games.none', { query: query.trim() })}</p>
            <Button variant="secondary" onClick={() => search('')}>
              {t('games.showAll')}
            </Button>
          </div>
        )}
        <Pagination
          page={page}
          pages={Math.ceil(found.length / PAGE_SIZE)}
          onChange={(n) => {
            setPage(n);
            top.current?.scrollIntoView();
          }}
        />
      </div>
    </div>
  );
}
