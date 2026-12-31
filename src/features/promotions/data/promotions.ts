import { IMAGES } from '@/constants/images';

export const promotionCategories = [
  'all',
  'cricket',
  'fast',
  'sports',
  'live',
  'slots',
  'table',
  'vip',
  'crash',
  'tournament',
] as const;
export type PromotionCategory = (typeof promotionCategories)[number];

export interface Promotion {
  /** Text key under "promotions.items" in the locale files. */
  id: string;
  image: string;
  /** Show the whole picture on a dark background instead of filling the banner. */
  contain?: boolean;
  /** Tabs that list it, besides All. SAMPLE: worked out from the title, not given by the owner. */
  categories: Exclude<PromotionCategory, 'all'>[];
  /** Yellow button. Without `to`, there is nothing to open yet (T-15) and it says so. */
  action?: { label: 'claim' | 'apply'; to?: string };
}

const { offers, gameBanners, home, pages } = IMAGES;
const DEPOSIT = '/account/deposit';

/**
 * SAMPLE offers from the owner's screenshot. Nothing pays them out yet.
 * Where our banner shows another amount than the text, a picture without words is used instead.
 */
export const promotions: Promotion[] = [
  { id: 'bigBash', image: offers.bigBash, categories: ['cricket', 'tournament'] },
  { id: 'spins88', image: offers.countdownSpins, categories: ['slots'] },
  { id: 'luckyDraw', image: offers.countdownDraw, categories: ['tournament'] },
  { id: 'referralBoost', image: offers.countdownReferral, categories: [] },
  { id: 'usdt', image: offers.usdt, categories: [] },
  { id: 'lottery', image: IMAGES.promotions.ticket, categories: [] },
  {
    id: 'vipDeposit',
    image: pages.crown,
    contain: true,
    categories: ['vip'],
    action: { label: 'apply', to: DEPOSIT },
  },
  {
    id: 'slotsCashback',
    image: offers.slotsCashback,
    categories: ['slots'],
    action: { label: 'claim' },
  },
  {
    id: 'fishingCashback',
    image: gameBanners.fishing,
    categories: [],
    action: { label: 'claim' },
  },
  {
    id: 'liveCashback',
    image: offers.liveCashback,
    categories: ['live'],
    action: { label: 'claim' },
  },
  {
    id: 'crashCashback',
    image: gameBanners.fast,
    categories: ['crash', 'fast'],
    action: { label: 'claim' },
  },
  {
    id: 'crashFirst',
    image: offers.crashWelcome,
    categories: ['crash', 'fast'],
    action: { label: 'claim', to: DEPOSIT },
  },
  {
    id: 'liveFirst',
    image: gameBanners.live,
    categories: ['live'],
    action: { label: 'claim', to: DEPOSIT },
  },
  {
    id: 'sportsFirst',
    image: offers.sportsWelcome,
    categories: ['sports', 'cricket'],
    action: { label: 'claim', to: DEPOSIT },
  },
  {
    id: 'unlimited',
    image: offers.reload,
    categories: ['slots', 'live', 'crash'],
    action: { label: 'apply', to: DEPOSIT },
  },
  { id: 'weekly', image: offers.weekly, categories: ['slots', 'live', 'crash'] },
  {
    id: 'jiliSpins',
    image: gameBanners.slots,
    categories: ['slots'],
    action: { label: 'claim', to: DEPOSIT },
  },
  { id: 'jiliJackpot', image: gameBanners.slots, categories: ['slots'] },
  { id: 'vip', image: pages.crown, contain: true, categories: ['vip'] },
  { id: 'refer', image: home.refer, categories: [] },
  {
    id: 'store',
    image: pages.gift,
    contain: true,
    categories: [],
    action: { label: 'claim', to: '/rewards' },
  },
  { id: 'pass', image: offers.pass, categories: [], action: { label: 'apply', to: '/pass' } },
  { id: 'birthday', image: pages.gift, contain: true, categories: [] },
  { id: 'affiliate', image: offers.commission, categories: [] },
];

/** Free coins a signed-in player can collect once a day. */
export const DAILY_COINS = 20;
