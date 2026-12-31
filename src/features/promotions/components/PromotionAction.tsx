import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/site';
import { useIsAuthenticated } from '@/hooks/redux';
import type { Promotion } from '../data/promotions';

interface PromotionActionProps {
  promotion: Promotion;
  /** Closes the dialog the button is in. An open dialog would cover the message. */
  onClose?: () => void;
}

/** Claim Now / Apply Now. Shows nothing for an offer without an action. */
export function PromotionAction({ promotion: { action }, onClose }: PromotionActionProps) {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  if (!action) return null;
  const label = t(`promotions.${action.label}`);
  if (action.to) return <Button to={action.to}>{label}</Button>;
  if (!isAuthenticated)
    return (
      <Button to="/login" state={{ from: '/promotions' }}>
        {label}
      </Button>
    );
  const claim = () => {
    onClose?.();
    toast(t('common.notReady'));
  };
  return <Button onClick={claim}>{label}</Button>;
}
