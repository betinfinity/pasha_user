import { useTranslation } from 'react-i18next';
import { useAppDispatch, useIsAuthenticated } from '@/hooks/redux';
import { cn } from '@/utils';
import { demoSession } from '../api/mockAuth';
import { clearAuth, login } from '../store/authSlice';

/**
 * Shows the site as a signed-in demo player, or as a visitor, while there is no login API.
 * Hidden unless VITE_DEV_MOCK_API=true. Remove together with api/mockAuth.ts.
 */
export function PreviewSwitch() {
  const { t } = useTranslation('site');
  const on = useIsAuthenticated();
  const dispatch = useAppDispatch();
  if (import.meta.env.VITE_DEV_MOCK_API !== 'true') return null;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={t('nav.preview')}
      title={t('nav.preview')}
      className="fixed bottom-20 left-2 z-[5] flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-2 py-1 text-sm font-medium text-ink shadow-lg md:bottom-6 "
      onClick={() => dispatch(on ? clearAuth() : login(demoSession()))}
    >
      <span
        className={cn('flex h-6 w-11 rounded-full p-0.5', on ? 'bg-success' : 'bg-ink-soft')}
        aria-hidden="true"
      >
        <span
          className={cn('size-5 rounded-full bg-white transition-transform', on && 'translate-x-5')}
        />
      </span>
      {/* Shown only where the page margin is wide enough, so it never covers the sidebar */}
      <span className="hidden pr-1 min-[1700px]:inline">{t('nav.preview')}</span>
    </button>
  );
}
