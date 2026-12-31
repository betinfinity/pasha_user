import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CURRENCIES, sampleWallet } from '@/constants/wallet';
import { useCurrency, useMoney } from '@/hooks/useMoney';

/** Balance, hidden until pressed, with a shortcut to the deposit page. */
export function BalancePill() {
  const { t } = useTranslation('site');
  const money = useMoney();
  const { symbol } = CURRENCIES[useCurrency()];
  const [shown, setShown] = useState(false);
  return (
    <div className="flex w-fit items-center rounded-full bg-line">
      <button
        type="button"
        className="min-h-10 min-w-24 rounded-full px-4 font-medium tabular-nums"
        aria-label={shown ? undefined : t('nav.showBalance')}
        title={t(shown ? 'nav.hideBalance' : 'nav.showBalance')}
        onClick={() => setShown((s) => !s)}
      >
        {shown ? money(sampleWallet.balance) : `${symbol} *.**`}
      </button>
      <Link
        to="/account/deposit"
        className="grid size-10 place-items-center rounded-full bg-accent text-on-accent hover:bg-accent-hover"
        aria-label={t('account.deposit')}
      >
        <Plus className="size-6" strokeWidth={3} aria-hidden="true" />
      </Link>
    </div>
  );
}
