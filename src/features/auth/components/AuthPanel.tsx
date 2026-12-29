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
  /** Picture across the top of the panel. */
  banner?: ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
  footer?: ReactNode;
  children: ReactNode;
}

/** Shared frame for login and register. Signed-in visitors go to the page they came for, or home. */
export function AuthPanel({
  title,
  intro,
  formError,
  wide,
  banner,
  onSubmit,
  footer,
  children,
}: AuthPanelProps) {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  const { state } = useLocation();
  if (isAuthenticated) return <Navigate to={state?.from ?? '/'} replace />;
  return (
    <div className="grow bg-surface text-center md:bg-page md:pb-7 md:pt-5" data-auth>
      <h1 className="bg-black py-3 text-base text-brand md:bg-transparent md:py-0 md:text-2xl md:text-ink">
        {title}
      </h1>
      <p className="mt-6 px-4 md:mt-0.5">{intro}</p>
      <Card
        className={cn(
          'mx-auto mt-5 w-full !rounded-none p-0 text-left',
          wide ? 'max-w-[56.75rem]' : 'max-w-[37.75rem]'
        )}
      >
        {banner}
        <div
          className={cn('mx-auto px-6 py-8 md:px-0', wide ? 'max-w-[34.5rem]' : 'max-w-[32.25rem]')}
        >
          <form noValidate onSubmit={onSubmit} className="grid gap-6">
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
          {footer && <div className="mt-4 text-center text-xs leading-5">{footer}</div>}
        </div>
      </Card>
    </div>
  );
}
