import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { useAppDispatch, useIsAuthenticated } from '@/hooks/redux';
import { clearAuth } from '@/store';
import { BalancePill } from './BalancePill';
import { Button } from './Button';
import { Logo } from './Logo';
import { NavTag } from './NavTag';
import { infoLinks, navLinks } from './navLinks';

const item =
  'flex min-h-11 items-center gap-2 border-l-4 border-transparent px-4 text-ink no-underline hover:bg-sunk aria-[current=page]:border-brand aria-[current=page]:bg-sunk aria-[current=page]:font-bold';

/** Menu button and side panel for phones and tablets. */
export function MenuDrawer() {
  const { t } = useTranslation('site');
  const ref = useRef<HTMLDialogElement>(null);
  const { key } = useLocation();
  const isAuthenticated = useIsAuthenticated();
  const dispatch = useAppDispatch();
  const close = () => ref.current?.close();
  useEffect(() => ref.current?.close(), [key]); // close after following a link

  return (
    <>
      <button
        type="button"
        className="grid size-10 place-items-center rounded-lg hover:bg-sunk xl:hidden"
        aria-label={t('nav.openMenu')}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label={t('nav.label')}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] overflow-y-auto bg-surface pb-6 text-ink backdrop:bg-black/70"
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="flex items-center justify-between p-3">
          <Logo />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg hover:bg-sunk"
            aria-label={t('nav.closeMenu')}
            onClick={close}
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        {isAuthenticated && (
          <div className="px-4 pb-3">
            <BalancePill />
          </div>
        )}
        <nav aria-label={t('nav.label')}>
          {navLinks.map(({ key: name, to, tag }) => (
            <NavLink key={name} to={to} end className={item}>
              {t(`nav.${name}`)}
              {tag && <NavTag tag={tag} />}
            </NavLink>
          ))}
          <div className="my-2 border-t border-line" />
          {isAuthenticated && (
            <NavLink to="/account/profile" className={item}>
              {t('nav.account')}
            </NavLink>
          )}
          {infoLinks.map((topic) => (
            <NavLink key={topic} to={`/info/${topic}`} className={item}>
              {t(`info.${topic}.title`)}
            </NavLink>
          ))}
        </nav>
        {isAuthenticated && (
          <Button
            variant="secondary"
            size="s"
            className="mx-4 mt-4"
            onClick={() => {
              close();
              dispatch(clearAuth());
            }}
          >
            {t('nav.logout')}
          </Button>
        )}
      </dialog>
    </>
  );
}
