import type { ArtName } from '@/components/site/GameArt';

export const gameCategories = ['all', 'batting', 'fielding', 'quiz'] as const;
export type GameCategory = (typeof gameCategories)[number];
interface Game {
  id: ArtName;
  category: Exclude<GameCategory, 'all'>;
  image?: string;
}

// `id` is also the key for the name/text in the locale files and the drawing in GameArt.
// Add `image: '/path.jpg'` to an item to show a picture in place of the drawing.
export const games: Game[] = [
  { id: 'superOver', category: 'batting' },
  { id: 'topOfOff', category: 'fielding' },
  { id: 'wagonWheel', category: 'batting' },
  { id: 'scorebook', category: 'quiz' },
  { id: 'highCatch', category: 'fielding' },
  { id: 'theToss', category: 'quiz' },
  { id: 'middleIt', category: 'batting' },
  { id: 'fieldSetter', category: 'fielding' },
];
