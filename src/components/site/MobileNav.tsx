import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { clearAuth } from '@/store';
import './MobileNav.css';

const icons = {
  home: <path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z" />,
  matches: <path d="M4 5h16v14H4zM12 5v14M4 10h16" />,
  games: <path d="M8 4v16M12 4v16M16 4v16M7 4h10" />,
  account: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.500-6 8-6s8 2 8 6" />,
};
const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {icons[name]}
  </svg>
);

export function MobileNav() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const dispatch = useAppDispatch();
  const { pathname, hash } = useLocation();
  const links: { name: keyof typeof icons; to: string; active: boolean }[] = [
    { name: 'home', to: '/', active: pathname === '/' && !hash },
    { name: 'matches', to: '/#matches', active: hash === '#matches' },
    { name: 'games', to: '/#games', active: hash === '#games' },
  ];
  return (
    <nav className="mobile-nav" aria-label={t('nav.label')}>
      {links.map((l) => (
        <Link key={l.name} to={l.to} aria-current={l.active ? 'page' : undefined}>
          <Icon name={l.name} />
          {t(`nav.${l.name}`)}
        </Link>
      ))}
      {user ? (
        <button type="button" onClick={() => dispatch(clearAuth())}>
          <Icon name="account" />
          {t('nav.logout')}
        </button>
      ) : (
        <Link to="/login" aria-current={pathname === '/login' ? 'page' : undefined}>
          <Icon name="account" />
          {t('nav.login')}
        </Link>
      )}
    </nav>
  );
}
