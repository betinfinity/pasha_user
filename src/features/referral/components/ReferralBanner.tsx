import { useTranslation } from 'react-i18next';
import { IMAGES } from '@/constants/images';
import { useMoney } from '@/hooks/useMoney';
import { program } from '../data/program';

const coin = 'pointer-events-none absolute z-[1] max-md:hidden';

/** Yellow banner with coins around it. Place it in a card that is `relative`. */
export function ReferralBanner() {
  const { t } = useTranslation('site');
  const amount = useMoney()(program.bonus, 0);
  return (
    <>
      <img src={IMAGES.referral.coin} alt="" className={`${coin} left-4 top-1 w-14 -scale-x-100`} />
      <img src={IMAGES.referral.coin} alt="" className={`${coin} bottom-4 right-6 w-14`} />
      <img src={IMAGES.referral.coin} alt="" className={`${coin} -bottom-8 -left-8 w-20`} />
      <div className="relative mb-4 grid min-h-40 content-center gap-1 rounded-panel bg-[#ffd42a] p-4 text-black md:min-h-44 md:p-5">
        {/* Taller than the band, because a coin sticks out at the top */}
        <img
          src={IMAGES.referral.banner}
          alt=""
          className="absolute bottom-0 right-0 h-[121.7%] w-auto max-w-full rounded-br-panel object-cover object-right max-sm:opacity-40"
        />
        <p className="relative">{t('referral.bannerTop')}</p>
        <p className="relative text-4xl font-bold">{amount}</p>
        <p className="relative">{t('referral.bannerEnd', { amount })}</p>
      </div>
    </>
  );
}
