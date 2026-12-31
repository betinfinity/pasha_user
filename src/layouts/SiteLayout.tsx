import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import '@fontsource-variable/heebo';
import '@fontsource-variable/anek-devanagari/wdth.css';
import '@fontsource-variable/anek-bangla/wdth.css';
import { FloatingLinks } from '@/components/site/FloatingLinks';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { MobileNav } from '@/components/site/MobileNav';
import { PreviewSwitch } from '@/features/auth';

/** Frame for the every page. */
export function SiteLayout() {
  const { t } = useTranslation('site');
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return (
    <div className="flex min-h-screen flex-col">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3"
        href="#main"
      >
        {t('skip')}
      </a>
      <Header />
      <main id="main" className="flex grow flex-col focus:outline-none" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer showLinks={pathname !== '/login' && pathname !== '/register'} />
      <FloatingLinks />
      <PreviewSwitch />
      <MobileNav />
    </div>
  );
}
