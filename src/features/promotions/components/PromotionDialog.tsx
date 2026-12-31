import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@/components/site';
import type { Promotion } from '../data/promotions';
import { PromotionAction } from './PromotionAction';
import { PromotionBanner } from './PromotionBanner';

interface PromotionDialogProps {
  promotion: Promotion | null;
  onClose: () => void;
}

/** Opened by More Details. The owner's design and the offers' terms are still missing (T-22). */
export function PromotionDialog({ promotion, onClose }: PromotionDialogProps) {
  const { t } = useTranslation('site');
  return (
    <Modal
      open={Boolean(promotion)}
      title={promotion ? t(`promotions.items.${promotion.id}.title`) : ''}
      onClose={onClose}
      wide
    >
      {promotion && (
        <>
          <PromotionBanner promotion={promotion} className="modal-image" />
          <p className="text-ink">{t(`promotions.items.${promotion.id}.text`)}</p>
          <section className="rounded-control bg-sunk p-4">
            <h3 className="mb-1 text-base">{t('promotions.terms')}</h3>
            <p className="text-sm">{t('promotions.termsSoon')}</p>
          </section>
          <div className="modal-actions">
            <PromotionAction promotion={promotion} onClose={onClose} />
            <Button variant="secondary" onClick={onClose}>
              {t('games.close')}
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}
