import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, ClaimButton, PictureLink, Tabs } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { today, usePlayer } from '@/hooks/usePlayer';
import {
  DAILY_COINS,
  offers,
  promotions,
  promotionTypes,
  type PromotionType,
} from '../data/promotions';

export function PromotionsPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { signedIn } = usePlayer();
  const [type, setType] = useState<PromotionType>('all');
  // The welcome offer is only for people without an account
  const shown = promotions.filter(
    (p) => (type === 'all' || p.type === type) && !(signedIn && p.to === '/register')
  );
  return (
    <div className="wrap section">
      <h1 className="mb-4">{t('nav.promotions')}</h1>
      <Tabs
        label={t('nav.promotions')}
        value={type}
        onChange={setType}
        items={promotionTypes.map((value) => ({ value, label: t(`promotions.types.${value}`) }))}
      />
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ id, image, to }) => (
          <li key={id}>
            <Card className="flex h-full flex-col overflow-hidden p-0">
              <img src={image} alt="" className="aspect-[2/1] w-full object-cover" />
              <div className="flex grow flex-col items-start gap-2 p-4">
                <h2 className="text-xl md:text-xl">{t(`promotions.${id}.title`)}</h2>
                <p className="mb-2">{t(`promotions.${id}.text`, { coins: number(DAILY_COINS) })}</p>
                <div className="mt-auto">
                  {to ? (
                    <Button size="s" to={to}>
                      {t(`promotions.${id}.cta`)}
                    </Button>
                  ) : signedIn ? (
                    <ClaimButton
                      claim={`daily:${today()}`}
                      historyKey="daily"
                      amount={DAILY_COINS}
                    />
                  ) : (
                    <Button size="s" to="/login" state={{ from: '/promotions' }}>
                      {t('claim.login')}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
      {!shown.length && <p>{t('promotions.none')}</p>}
      <h2 className="mb-4 mt-10">{t('promotions.offers')}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => (
          <li key={o.image}>
            <PictureLink {...o} className="aspect-[27/10] overflow-hidden rounded-panel" />
          </li>
        ))}
      </ul>
    </div>
  );
}
