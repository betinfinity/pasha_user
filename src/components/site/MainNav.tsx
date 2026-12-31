import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/utils';
import { navLinks } from './navLinks';
import { NavTag } from './NavTag';

/** Dark menu bar for wide screens. Links with a `panel` open a picture popup below the header. */
export function MainNav() {
  const { t } = useTranslation('site');
  const { key: locationKey } = useLocation();
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setOpen(null), [locationKey]); // close after following a link
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    // The nav must not be positioned: the popup is placed against the sticky header instead.
    // The space at the top lets the badges stick out above the bar without being cut off.
    <nav className="-mt-4 hidden overflow-x-auto pt-4 xl:block" aria-label={t('nav.label')}>
      <ul className="flex w-max min-w-full bg-board px-3 2xl:justify-center">
        {navLinks
          .filter((l) => l.inBar !== false)
          .map(({ key, to, tag, panel }) => (
            <li
              key={key}
              // Not onMouseEnter: React skips it when the hovered popup has just been removed
              onMouseOver={() => setOpen(panel ? key : null)}
              onMouseLeave={() => setOpen(null)}
              onFocus={() => setOpen(panel ? key : null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
            >
              <NavLink
                to={to}
                end
                className={cn(
                  'relative flex min-h-[3.75rem] items-center whitespace-nowrap px-2.5 text-sm font-medium text-board-ink no-underline hover:bg-brand/25 hover:text-brand after:absolute after:inset-x-2 after:bottom-2 after:h-1 aria-[current=page]:text-brand aria-[current=page]:after:bg-brand 2xl:px-3.5 2xl:text-base',
                  open === key && 'bg-brand/25 text-brand'
                )}
              >
                {t(`nav.${key}`)}
                {tag && (
                  <span className="absolute -right-1 -top-3.5 2xl:-right-2">
                    <NavTag tag={tag} />
                  </span>
                )}
              </NavLink>
              {panel && open === key && (
                <div
                  className="absolute inset-x-0 top-full max-h-[calc(100vh-9rem)] overflow-y-auto bg-black/85 py-8 shadow-lg"
                  data-nav-panel
                >
                  <ul className="wrap grid grid-cols-4 justify-items-center gap-x-6 gap-y-8">
                    {panel.map((tile) => (
                      <li key={tile.id}>
                        <Link
                          to={tile.to}
                          className="group relative block h-40 w-32 overflow-hidden rounded-t-lg bg-gradient-to-b from-transparent to-accent no-underline"
                        >
                          <img
                            src={tile.image}
                            alt=""
                            className={cn(
                              'h-full w-full transition-transform group-hover:scale-105 motion-reduce:transition-none',
                              key === 'vip' ? 'object-contain px-3 pb-10' : 'object-cover'
                            )}
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black from-70% to-transparent px-1 pb-2 pt-6 text-center text-sm font-bold leading-tight text-white group-hover:text-brand">
                            {tile.name ?? t(tile.label)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
      </ul>
    </nav>
  );
}
