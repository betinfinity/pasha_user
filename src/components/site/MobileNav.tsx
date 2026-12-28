import { CircleUser, Dices, Gift, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { useIsAuthenticated } from '@/hooks/redux';
import { Button } from './Button';

const links = [
  { key: 'home', to: '/', Icon: Home },
  { key: 'games', to: '/games', Icon: Dices },
  { key: 'rewards', to: '/rewards', Icon: Gift },
  { key: 'account', to: '/account', Icon: CircleUser },
];

/** Phone bar at the bottom: register and log in for visitors, a menu once signed in. */
export function MobileNav() {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  const { pathname } = useLocation();
  if (!isAuthenticated && (pathname === '/login' || pathname === '/register')) return null;
  return (
    <div
      className="sticky bottom-0 z-10 bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_4px_rgb(0_0_0/0.2)] md:hidden"
      data-mobile-nav
    >
      {isAuthenticated ? (
        <nav className="grid grid-cols-4" aria-label={t('nav.quick')}>
          {links.map(({ key, to, Icon }) => (
            <NavLink
              key={key}
              to={to}
              end={to === '/'}
              className="grid min-h-14 content-center justify-items-center gap-0.5 text-xs font-medium text-ink no-underline aria-[current=page]:text-link"
            >
              <Icon className="size-5" aria-hidden="true" />
              {t(`nav.${key}`)}
            </NavLink>
          ))}
        </nav>
      ) : (
        <div className="grid grid-cols-2">
          <Button to="/register" className="min-h-[3.75rem] rounded-none">
            {t('nav.register')}
          </Button>
          <Button to="/login" variant="accent" className="min-h-[3.75rem] rounded-none">
            {t('nav.login')}
          </Button>
        </div>
      )}
    </div>
  );
}
