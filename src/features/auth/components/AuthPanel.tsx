import type { FormEventHandler, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router-dom';
import { GameArt, type ArtName } from '@/components/site/GameArt';
import { useIsAuthenticated } from '@/hooks/redux';
import './AuthPanel.css';

interface AuthPanelProps {
  title: string;
  intro?: string;
  art: ArtName;
  /** A key under "errors" in src/locales/site. */
  formError?: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  footer: ReactNode;
  children: ReactNode;
}

/** Shared frame for login and register. Signed-in visitors go to the page they came for, or home. */
export function AuthPanel({
  title,
  intro,
  art,
  formError,
  onSubmit,
  footer,
  children,
}: AuthPanelProps) {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  const { state } = useLocation();
  if (isAuthenticated) return <Navigate to={state?.from ?? '/'} replace />;
  return (
    <div className="wrap auth">
      <GameArt name={art} className="auth-art" />
      <div className="auth-panel">
        <h1>{title}</h1>
        {intro && <p className="auth-intro">{intro}</p>}
        <form noValidate onSubmit={onSubmit}>
          <div role="alert">
            {formError && <p className="auth-error">{t(`errors.${formError}`)}</p>}
          </div>
          {children}
        </form>
        <p>{footer}</p>
      </div>
    </div>
  );
}
