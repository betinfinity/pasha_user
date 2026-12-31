import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { copyToClipboard } from '@/utils';
import { useCurrentUser } from './redux';

/** Referral code and link of the signed-in player. */
export function useReferral() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  // TODO(T-15): use the code from the API. The register page fills in ?ref= but nothing checks it yet
  const code = user ? `BB${user.id.padStart(5, '0')}` : '';
  const link = `${window.location.origin}/register?ref=${code}`;

  /** Opens the phone's share menu, or copies the link where there is none. */
  const share = async () => {
    if (navigator.share) {
      await navigator.share({ url: link }).catch(() => undefined); // closed by the player
      return;
    }
    if (await copyToClipboard(link)) toast.success(t('common.copied'));
    else toast.error(t('common.copyFailed'));
  };
  return { code, link, share };
}
