import { useTranslation } from 'react-i18next';
import { Button } from '@/components/site';
import type { Promotion } from '../data/promotions';
import { PromotionAction } from './PromotionAction';
import { PromotionBanner } from './PromotionBanner';

interface PromotionCardProps {
  promotion: Promotion;
  onDetails: () => void;
}

export function PromotionCard({ promotion, onDetails }: PromotionCardProps) {
  const { t } = useTranslation('site');
  const title = t(`promotions.items.${promotion.id}.title`);
  return (
    <article className="flex h-full flex-col gap-4 rounded-panel bg-sunk p-4 md:p-6">
      <PromotionBanner promotion={promotion} />
      <h2 className="text-lg md:text-xl">{title}</h2>
      <p className="text-ink">{t(`promotions.items.${promotion.id}.text`)}</p>
      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <Button
          variant="accent"
          onClick={onDetails}
          aria-label={`${t('promotions.more')}: ${title}`}
        >
          {t('promotions.more')}
        </Button>
        <PromotionAction promotion={promotion} />
      </div>
    </article>
  );
}
