import { IMAGES } from './images';

/** `phone` checks a mobile number without the country code; a leading 0 is allowed. */
export const CURRENCIES = {
  BDT: { symbol: '৳', dial: '+880', phone: /^0?1[3-9]\d{8}$/, flag: IMAGES.flags.bangladesh },
  INR: { symbol: '₹', dial: '+91', phone: /^0?[6-9]\d{9}$/, flag: IMAGES.flags.india },
};
export type CurrencyCode = keyof typeof CURRENCIES;
export const DEFAULT_CURRENCY: CurrencyCode = 'BDT';

/** SAMPLE amounts of the signed-in player, until the wallet API exists (T-17). */
export const sampleWallet = {
  balance: 0,
  referral: 0,
  turnover: { done: 0, needed: 180_000 },
};
