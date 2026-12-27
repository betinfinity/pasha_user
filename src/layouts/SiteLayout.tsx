import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import '@fontsource-variable/anek-latin/wdth.css';
import '@fontsource-variable/anek-devanagari/wdth.css';
import '@fontsource-variable/anek-bangla/wdth.css';
import '@/styles/site.css';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { MobileNav } from '@/components/site/MobileNav';

/** Frame for the public pages: home, login and register. */
export function SiteLayout() {
  const { t } = useTranslation('site');
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
