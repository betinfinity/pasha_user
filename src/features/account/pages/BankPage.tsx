import { useTranslation } from 'react-i18next';
import { AccountPanel } from '../components/AccountPanel';

/** Placeholder: there is no design or API for this page yet (T-17). */
export function BankPage() {
  const { t } = useTranslation('site');
  return (
    <AccountPanel title={t('account.bank')}>
      <p>{t('account.noBank')}</p>
    </AccountPanel>
  );
}
