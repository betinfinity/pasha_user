import type { PictureLinkProps } from '@/components/site';
import { IMAGES } from '@/constants/images';

export const promotionTypes = ['all', 'new', 'daily', 'members'] as const;
export type PromotionType = (typeof promotionTypes)[number];
interface Promotion {
  id: string;
  type: Exclude<PromotionType, 'all'>;
  image: string;
  /** Page the button opens. Without it, the card shows a claim button for the daily coins. */
  to?: string;
}

// `id` is the text key under "promotions" in the locale files.
export const promotions: Promotion[] = [
  { id: 'daily', type: 'daily', image: IMAGES.promotions.daily },
  { id: 'wheel', type: 'daily', image: IMAGES.promotions.wheel, to: '/wheel' },
  { id: 'ticket', type: 'daily', image: IMAGES.promotions.ticket, to: '/lottery' },
  { id: 'welcome', type: 'new', image: IMAGES.promotions.welcome, to: '/register' },
  { id: 'friends', type: 'members', image: IMAGES.promotions.friends, to: '/referral' },
  { id: 'pass', type: 'members', image: IMAGES.promotions.pass, to: '/pass' },
];
export const DAILY_COINS = 20;

const offer = (id: keyof typeof IMAGES.offers, alt: string, to: string): PictureLinkProps => ({
  image: IMAGES.offers[id],
  alt,
  to,
});
/** Offer banners. The amounts are drawn on the pictures; nothing in the app pays them out yet (T-15, T-17). */
export const offers = [
  offer('slotsWelcome', 'Welcome bonus: 100% slots', '/games/slots'),
  offer('liveWelcome', 'Welcome bonus: 100% live casino', '/games/live'),
  offer('sportsWelcome', 'Welcome bonus: 100% sports', '/matches'),
  offer('crashWelcome', 'Welcome bonus: 50% crash', '/games/crash'),
  offer('weekly', '20% weekly bonus. Get up to ₹5,000', '/games'),
  offer('reload', '5% unlimited reload bonus', '/games'),
  offer('slotsCashback', 'Weekly cashback: 18.88% slots', '/games/slots'),
  offer('liveCashback', 'Weekly cashback: 8.88% live casino', '/games/live'),
  offer('crashCashback', 'Weekly cashback: 10.88% crash and fast games', '/games/crash'),
  offer('birthday', '₹4,288 birthday bonus', '/vip'),
  offer('refer', 'Earn ₹600: refer a friend', '/referral'),
  offer('pass', 'Exclusive Betting Pass', '/pass'),
  offer('commission', '40% commission starts here', '/affiliate'),
  offer('usdt', 'Play now with USDT. 5% daily bonus offer', '/games'),
];
