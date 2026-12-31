import { Bell, Gift, Unlock, UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { useInbox } from '@/hooks/useInbox';
import { useNumber } from '@/hooks/useNumber';
import { clearAuth } from '@/store';
import { BalancePill } from './BalancePill';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { MainNav } from './MainNav';
import { MenuDrawer } from './MenuDrawer';
import { TeamLogos } from './TeamLogos';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const { unread } = useInbox();
  const number = useNumber();
  const dispatch = useAppDispatch();
  const shortcuts = [
    { to: '/account/profile', label: t('account.profile'), Icon: UserRound },
    { to: '/rewards', label: t('nav.rewards'), Icon: Gift },
    {
      to: '/account/inbox',
      label: t('nav.inbox', { n: number(unread) }),
      Icon: Bell,
      count: unread,
    },
  ];
  return (
    <header className="sticky top-0 z-10 shadow">
      <div className="flex min-h-14 items-center gap-2 bg-surface px-3 md:min-h-20 md:gap-3 md:px-6">
        <MenuDrawer />
        <Link to="/" className="mr-auto flex items-center text-ink no-underline">
          <Logo />
          <TeamLogos />
        </Link>
        {/* On phones these are in MobileNav and MenuDrawer */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="hidden max-w-48 truncate font-bold lg:block" data-user>
                {user.username ?? user.name}
              </span>
              {shortcuts.map(({ to, label, Icon, count }) => (
                <Link
                  key={to}
                  to={to}
                  aria-label={label}
                  title={label}
                  className="relative grid size-11 place-items-center rounded-full bg-brand text-on-brand hover:bg-brand-hover"
                >
                  <Icon className="size-5" strokeWidth={2.5} aria-hidden="true" />
                  {Boolean(count) && (
                    <span
                      className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-on-accent"
                      aria-hidden="true"
                    >
                      {number(count ?? 0)}
                    </span>
                  )}
                </Link>
              ))}
              <div className="border-l border-line pl-3">
                <BalancePill />
              </div>
            </>
          ) : (
            <>
              <Button size="s" to="/login" className="min-w-28">
                {t('nav.login')}
              </Button>
              <Button variant="accent" size="s" to="/register" className="min-w-28">
                {t('nav.register')}
              </Button>
            </>
          )}
        </div>
        <LanguageSwitcher />
        <ThemeToggle />
        {user && (
          <button
            type="button"
            className="hidden size-10 place-items-center rounded-full hover:bg-sunk md:grid"
            aria-label={t('nav.logout')}
            title={t('nav.logout')}
            onClick={() => dispatch(clearAuth())}
          >
            <Unlock className="size-6" aria-hidden="true" />
          </button>
        )}
      </div>
      <MainNav />
    </header>
  );
}
