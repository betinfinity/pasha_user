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
  /** Picture across the top of the card. */
  banner?: string;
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
    <div className="grow bg-surface text-center md:bg-page md:pb-16 md:pt-4" data-auth>
      <h1 className="bg-black py-3 text-base text-brand md:bg-transparent md:py-0 md:text-3xl md:text-ink">
        {title}
      </h1>
      <p className="mt-6 px-4 md:mt-1">{intro}</p>
      <Card
        className={cn(
          'mx-auto mt-5 w-full overflow-hidden p-0 max-md:rounded-none text-left',
          wide ? 'md:w-[clamp(39.5rem,50vw,80rem)]' : 'md:w-[clamp(28rem,33vw,53rem)]'
        )}
      >
        {banner && <img src={banner} alt="" className="h-auto w-full" />}
        <div className={cn('px-5 py-6 md:py-8', wide ? 'md:px-[18.5%]' : 'md:px-11')}>
          <form noValidate onSubmit={onSubmit} className="grid gap-5">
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
          <div className="mt-5 grid gap-2 text-center text-sm">{footer}</div>
        </div>
      </Card>
    </div>
  );
}
