import { useTranslation } from 'react-i18next';
import { AuthButtons, Card, PageHero } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useNumber } from '@/hooks/useNumber';

/** Referral page for visitors: what it is and how it works. */
export function ReferralIntro() {
  const { t } = useTranslation('site');
  const number = useNumber();
  return (
    <>
      <PageHero title={t('nav.referral')} text={t('referral.intro')} image={IMAGES.offers.refer}>
        <AuthButtons />
      </PageHero>
      <div className="wrap section">
        <Card>
          <h2 className="mb-5">{t('referral.how')}</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            {['share', 'join', 'reward'].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-bold text-on-brand">
                  {number(i + 1)}
                </span>
                <p>{t(`referral.${step}`)}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}
