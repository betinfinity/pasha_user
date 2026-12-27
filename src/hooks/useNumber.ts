import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

/** Returns a formatter that writes numbers in the current language's own digits. */
export function useNumber() {
  const { i18n } = useTranslation();
  const lng = i18n.resolvedLanguage ?? 'en';
  return useCallback((n: number) => new Intl.NumberFormat(`${lng}-IN`).format(n), [lng]);
}
