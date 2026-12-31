import { useTranslation } from 'react-i18next';
import { IMAGES } from '@/constants/images';
import { PassProgress } from './PassProgress';

/** Casino band with the introduction and the player's progress. The tiger and chest need a wide screen. */
export function PassHero() {
  const { t } = useTranslation('site');
  return (
    <div
      className="bg-black bg-cover bg-center text-white"
      style={{ backgroundImage: `url("${IMAGES.pass.background}")` }}
    >
      <div className="wrap grid gap-x-[4%] py-8 md:py-12 min-[1800px]:min-h-[34rem] min-[1800px]:grid-cols-[13.5%_minmax(0,1fr)_5.6%] min-[1800px]:py-16">
        <img src={IMAGES.pass.tiger} alt="" className="mt-4 hidden w-full min-[1800px]:block" />
        <div className="grid content-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem] min-[2100px]:w-[83%] min-[2100px]:justify-self-end">
          <section className="relative isolate overflow-hidden rounded-[1.25rem] bg-black p-4 md:min-h-80 md:p-5">
            <img
              src={IMAGES.pass.card}
              alt=""
              className="absolute inset-0 -z-10 size-full object-cover object-right-top opacity-40 md:opacity-100"
            />
            <div className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-gradient-to-r from-black/80 via-black/60 to-transparent max-md:hidden" />
            <div className="grid gap-2 md:max-w-[54%]">
              <h1 className="text-2xl md:text-3xl">{t('pass.heroTitle')}</h1>
              <p className="text-lg font-bold leading-snug md:text-xl">{t('pass.heroLead')}</p>
              <p className="text-sm font-medium leading-normal">{t('pass.intro')}</p>
            </div>
          </section>
          <PassProgress />
        </div>
        <img src={IMAGES.pass.chest} alt="" className="mt-60 hidden w-full min-[1800px]:block" />
      </div>
    </div>
  );
}
