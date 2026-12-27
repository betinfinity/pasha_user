import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { clearAuth } from '@/store';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import './Header.css';

export function Header() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const dispatch = useAppDispatch();
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="header-logo">
          <Logo />
        </Link>
        <nav className="header-nav" aria-label={t('nav.label')}>
          <Link to="/#matches">{t('nav.matches')}</Link>
          <Link to="/#games">{t('nav.games')}</Link>
        </nav>
        <div className="header-tools">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
        <div className="header-account">
          {user ? (
            <>
              <span className="header-user">{t('nav.hello', { name: user.name })}</span>
              <Button variant="quiet" size="s" onClick={() => dispatch(clearAuth())}>
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <>
              <Button variant="quiet" size="s" to="/login">
                {t('nav.login')}
              </Button>
              <Button size="s" to="/register">
                {t('nav.register')}
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
