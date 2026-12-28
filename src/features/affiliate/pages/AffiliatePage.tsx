import { useTranslation } from 'react-i18next';
import { Accordion, Button, Card, PageHero } from '@/components/site';
import { IMAGES } from '@/constants/images';

export function AffiliatePage() {
  const { t } = useTranslation('site');
  return (
    <>
      <PageHero
        title={t('nav.affiliate')}
        text={t('affiliate.intro')}
        image={IMAGES.offers.commission}
      >
        <Button to="/info/contact">{t('affiliate.cta')}</Button>
      </PageHero>
      <div className="wrap section grid gap-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {['creators', 'clubs', 'sites'].map((who) => (
            <li key={who}>
              <Card className="h-full">
                <h2 className="mb-2 text-xl md:text-xl">{t(`affiliate.${who}.title`)}</h2>
                <p>{t(`affiliate.${who}.text`)}</p>
              </Card>
            </li>
          ))}
        </ul>
        <section>
          <h2 className="mb-4">{t('info.faq.title')}</h2>
          <Card className="py-1">
            <Accordion items={t('affiliate.faq', { returnObjects: true }) as []} />
          </Card>
        </section>
      </div>
    </>
  );
}
