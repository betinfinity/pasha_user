import { Coins } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { clearAuth } from '@/store';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { MainNav } from './MainNav';
import { MenuDrawer } from './MenuDrawer';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const { player } = usePlayer();
  const number = useNumber();
  const dispatch = useAppDispatch();
  return (
    <header className="sticky top-0 z-10 shadow">
      <div className="flex min-h-14 items-center gap-2 bg-surface px-3 md:min-h-20 md:gap-3 md:px-6">
        <MenuDrawer />
        <Link to="/" className="mr-auto text-ink no-underline">
          <Logo />
        </Link>
        {/* On phones these are in MobileNav and MenuDrawer */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                to="/account/history"
                className="flex items-center gap-1.5 font-bold tabular-nums text-ink no-underline hover:underline"
                aria-label={`${t('board.coins')} ${number(player.coins)}`}
                data-coins
              >
                <Coins className="size-5" aria-hidden="true" />
                {number(player.coins)}
              </Link>
              <Link
                to="/account/profile"
                className="max-w-48 truncate font-medium text-ink"
                data-user
              >
                {t('nav.hello', { name: user.name })}
              </Link>
              <Button variant="secondary" size="s" onClick={() => dispatch(clearAuth())}>
                {t('nav.logout')}
              </Button>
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
      </div>
      <MainNav />
    </header>
  );
}
