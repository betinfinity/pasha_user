import { IMAGES } from '@/constants/images';

/** SAMPLE options copied from the reference site. The payment API must supply these (T-17). */
export type PaymentMethod = keyof typeof IMAGES.payments;

export const deposit = {
  methods: [
    'nagad',
    'nagadSend',
    'nagadPayment',
    'bkashSend',
    'bkash',
    'bkashPayment',
    'upay',
    'usdt',
  ] as PaymentMethod[],
  channels: [
    { id: 'DPAY', bonus: 3 },
    { id: 'PAYTAKA', bonus: 3 },
    { id: 'ZAPPAY', bonus: 3 },
  ],
  amounts: [
    { amount: 200, bonus: 0 },
    { amount: 1000, bonus: 3 },
    { amount: 5000, bonus: 3 },
    { amount: 10000, bonus: 3 },
    { amount: 20000, bonus: 3 },
    { amount: 30000, bonus: 3 },
  ],
  min: 200,
  max: 30000,
};

export const withdrawal = {
  methods: ['bkash', 'nagad'] as PaymentMethod[],
  min: 500,
  max: 30000,
};
