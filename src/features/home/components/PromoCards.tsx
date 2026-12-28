import { useTranslation } from 'react-i18next';
import { Button, PictureLink } from '@/components/site';
import { IMAGES } from '@/constants/images';

/** Refer a friend and the Betting Pass, side by side. */
export function PromoCards() {
  const { t } = useTranslation('site');
  return (
    <section className="grid gap-5 md:grid-cols-[7fr_5fr]" aria-label={t('nav.promotions')}>
      <article
        className="flex min-h-52 flex-col items-start gap-2 rounded-panel bg-board bg-cover bg-right p-4 text-board-ink md:p-6"
        style={{ backgroundImage: `url("${IMAGES.home.refer}")` }}
      >
        <h2 className="text-xl md:text-2xl">{t('promotions.friends.title')}</h2>
        <p className="mb-3 max-w-[60%] text-sm">{t('promotions.friends.text')}</p>
        <Button to="/referral" size="s" className="mt-auto rounded-full">
          {t('promotions.friends.cta')}
        </Button>
      </article>
      <PictureLink
        image={IMAGES.home.passCard}
        alt="Exclusive Betting Pass. Deposit, level up and unlock real prizes"
        to="/pass"
        className="aspect-[5/2] overflow-hidden rounded-panel"
      />
    </section>
  );
}
