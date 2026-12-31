import { useTranslation } from 'react-i18next';
import { IMAGES } from '@/constants/images';

/** New or Hot badge on a menu link. */
export function NavTag({ tag }: { tag: 'new' | 'hot' }) {
  const { t } = useTranslation('site');
  if (tag === 'hot')
    return (
      <img src={IMAGES.hot} alt={t('nav.hot')} width={49} height={39} className="h-8 w-auto" />
    );
  return (
    <span className="grid h-6 min-w-7 place-items-center rounded-lg bg-[#047d20] px-1 text-[0.5625rem] font-black uppercase text-white">
      {t('nav.new')}
    </span>
  );
}
