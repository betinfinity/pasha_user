import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { CURRENCIES, DEFAULT_CURRENCY } from '@/constants/wallet';
import { useCurrentUser } from './redux';

/** Currency the player chose when registering. */
export const useCurrency = () => useCurrentUser()?.currency ?? DEFAULT_CURRENCY;

/** Returns a formatter such as 500 -> "৳ 500.00", with the digits of the current language. */
export function useMoney() {
  const { symbol } = CURRENCIES[useCurrency()];
  const { i18n } = useTranslation();
  const lng = i18n.resolvedLanguage ?? 'en';
  return useCallback(
    (amount: number, decimals = 2) =>
      `${symbol}\u00a0${new Intl.NumberFormat(`${lng}-IN`, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(amount)}`,
    [lng, symbol]
  );
}
