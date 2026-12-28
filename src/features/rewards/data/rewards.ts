import type { IMAGES } from '@/constants/images';

// Sample prices. `id` is the text key under "rewards" and the picture in IMAGES.rewards.
export const rewards: { id: keyof typeof IMAGES.rewards; price: number }[] = [
  { id: 'nightBall', price: 60 },
  { id: 'captainCap', price: 150 },
  { id: 'teamShirt', price: 250 },
  { id: 'stadiumFrame', price: 400 },
  { id: 'trophyBadge', price: 650 },
  { id: 'goldenBat', price: 1000 },
];
