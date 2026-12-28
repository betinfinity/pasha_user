import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { useIsAuthenticated } from '@/hooks/redux';
import { Button } from './Button';

/** Register and log in buttons that return to this page. Shows nothing once signed in. */
export function AuthButtons() {
  const { t } = useTranslation('site');
  const { pathname } = useLocation();
  if (useIsAuthenticated()) return null;
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="accent" to="/register" state={{ from: pathname }}>
        {t('nav.register')}
      </Button>
      <Button to="/login" state={{ from: pathname }}>
        {t('nav.login')}
      </Button>
    </div>
  );
}
