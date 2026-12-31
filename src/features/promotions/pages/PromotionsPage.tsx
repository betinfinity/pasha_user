import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ClaimButton, Tabs } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { today, usePlayer } from '@/hooks/usePlayer';
import { PromotionCard } from '../components/PromotionCard';
import { PromotionDialog } from '../components/PromotionDialog';
import {
  DAILY_COINS,
  promotionCategories,
  promotions,
  type Promotion,
  type PromotionCategory,
} from '../data/promotions';

export function PromotionsPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { signedIn } = usePlayer();
  const [category, setCategory] = useState<PromotionCategory>('all');
  const [open, setOpen] = useState<Promotion | null>(null);
  const shown = promotions.filter((p) => category === 'all' || p.categories.includes(category));
  return (
    <div className="bg-surface">
      <div className="wrap section">
        <h1 className="sr-only">{t('nav.promotions')}</h1>
        <div className="rounded-panel bg-sunk p-2">
          <Tabs
            label={t('nav.promotions')}
            value={category}
            onChange={setCategory}
            items={promotionCategories.map((value) => ({
              value,
              label: t(`promotions.categories.${value}`),
            }))}
          />
        </div>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {shown.map((promotion) => (
            <li key={promotion.id}>
              <PromotionCard promotion={promotion} onDetails={() => setOpen(promotion)} />
            </li>
          ))}
        </ul>
        {!shown.length && <p>{t('promotions.none')}</p>}
        {signedIn && (
          <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-panel bg-sunk p-4 md:p-6">
            <div>
              <h2 className="text-lg md:text-xl">{t('promotions.daily.title')}</h2>
              <p>{t('promotions.daily.text', { coins: number(DAILY_COINS) })}</p>
            </div>
            <ClaimButton claim={`daily:${today()}`} historyKey="daily" amount={DAILY_COINS} />
          </section>
        )}
        <PromotionDialog promotion={open} onClose={() => setOpen(null)} />
      </div>
    </div>
  );
}
