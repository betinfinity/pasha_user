import type { FormEventHandler, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router-dom';
import { Card } from '@/components/site';
import { useIsAuthenticated } from '@/hooks/redux';
import { cn } from '@/utils';

interface AuthPanelProps {
  title: string;
  intro: string;
  /** A key under "errors" in src/locales/site. */
  formError?: string;
  /** More room around longer forms. */
  wide?: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  footer: ReactNode;
  children: ReactNode;
}

/** Shared frame for login and register. Signed-in visitors go to the page they came for, or home. */
export function AuthPanel({
  title,
  intro,
  formError,
  wide,
  onSubmit,
  footer,
  children,
}: AuthPanelProps) {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  const { state } = useLocation();
  if (isAuthenticated) return <Navigate to={state?.from ?? '/'} replace />;
  return (
    <div className="grow bg-surface text-center md:bg-page md:pb-16 md:pt-4" data-auth>
      <h1 className="bg-black py-3 text-base text-brand md:bg-transparent md:py-0 md:text-3xl md:text-ink">
        {title}
      </h1>
      <p className="mt-6 px-4 md:mt-1">{intro}</p>
      <Card
        className={cn(
          'mx-auto w-full rounded-none px-8 py-6 text-left md:mt-5 md:px-11 md:py-8',
          wide ? 'max-w-[39.5rem]' : 'max-w-[26.5rem]'
        )}
      >
        <form noValidate onSubmit={onSubmit} className="mx-auto grid max-w-[23rem] gap-5">
          <div role="alert" className="empty:hidden">
            {formError && (
              <p
                className="rounded-control border border-error p-3 font-medium text-error"
                data-form-error
              >
                {t(`errors.${formError}`)}
              </p>
            )}
          </div>
          {children}
        </form>
        <p className="mx-auto mt-5 max-w-[23rem] border-t border-line pt-5 text-center text-sm">
          {footer}
        </p>
      </Card>
    </div>
  );
}
