import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { Button } from './Button';

interface ClaimButtonProps {
  /** Unique name, so the coins can be claimed once. */
  claim: string;
  /** Text key under "history" in src/locales/site. */
  historyKey: string;
  amount: number;
}

export function ClaimButton({ claim, historyKey, amount }: ClaimButtonProps) {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record } = usePlayer();
  if (player.claimed.includes(claim))
    return <p className="py-2 text-sm font-bold text-success">{t('claim.done')}</p>;
  return (
    <Button
      size="s"
      onClick={() => {
        record({ key: historyKey, amount, claim });
        toast.success(t('claim.added', { coins: number(amount) }));
      }}
    >
      {t('claim.cta', { coins: number(amount) })}
    </Button>
  );
}
