import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { cn } from '@/utils';

/** Shows the site on phones. There is no app to download, so it points to the browser. */
export function PhoneSection() {
  const { t } = useTranslation('site');
  return (
    <section
      className="grid items-center gap-10 py-10 md:grid-cols-2 md:py-16"
      aria-labelledby="phone-title"
    >
      <div className="grid justify-items-start gap-3 lg:pl-12">
        <h2 id="phone-title">{t('home.phoneTitle')}</h2>
        <p className="text-lg text-ink-soft">{t('home.phoneText')}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button to="/games">{t('banner.superOver.cta')}</Button>
          <Button to="/promotions" variant="secondary">
            {t('nav.promotions')}
          </Button>
        </div>
      </div>
      <div className="flex items-start justify-center gap-3 lg:gap-5" aria-hidden="true">
        <Phone className="w-[42%] max-w-60">
          <img src={IMAGES.games.superOver} alt="" className="w-full" />
          <div className="grid grid-cols-2 gap-1.5 p-2">
            {Object.values(IMAGES.games)
              .slice(1, 7)
              .map((src) => (
                <img key={src} src={src} alt="" className="rounded" />
              ))}
          </div>
        </Phone>
        <Phone className="mt-12 w-[29%] max-w-44">
          <div className="grid gap-2 bg-board p-2">
            {Object.values(IMAGES.vip)
              .slice(0, 5)
              .map((src) => (
                <div key={src} className="flex items-center gap-2 rounded bg-board-deep p-1">
                  <img src={src} alt="" className="w-1/4" />
                  <span className="h-2 grow rounded-full bg-brand" />
                </div>
              ))}
          </div>
        </Phone>
        <Phone className="mt-20 w-[29%] max-w-44">
          <div className="grid gap-3 bg-board-deep p-3">
            <div className="aspect-square rounded-full border-4 border-brand bg-[conic-gradient(rgb(var(--brand))_0_12.5%,#0066d1_0_25%,rgb(var(--brand))_0_37.5%,#0066d1_0_50%,rgb(var(--brand))_0_62.5%,#0066d1_0_75%,rgb(var(--brand))_0_87.5%,#0066d1_0)]" />
            <img src={IMAGES.pages.gift} alt="" />
          </div>
        </Phone>
      </div>
    </section>
  );
}

function Phone({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.25rem] border-4 border-black bg-white shadow-[0.5rem_0.75rem_1rem_rgb(0_0_0/0.35)]',
        className
      )}
    >
      <div className="flex items-center justify-between bg-white px-2 py-1.5">
        <img src={IMAGES.logo} alt="" className="w-12" />
        <span className="h-1.5 w-6 rounded-full bg-brand" />
      </div>
      {children}
      <div className="grid grid-cols-2">
        <span className="h-5 bg-brand" />
        <span className="h-5 bg-accent" />
      </div>
    </div>
  );
}
