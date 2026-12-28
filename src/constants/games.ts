import { IMAGES, providerGameImage } from './images';
import { providerGames } from './providerGames';

/** One page and one menu link each: /games/slots... Text is under "nav" and "browse" in the locale files. */
export const gameCategories = [
  { id: 'slots', image: IMAGES.gameBanners.slots, icon: IMAGES.gameIcons.slots },
  { id: 'live', image: IMAGES.gameBanners.live, icon: IMAGES.gameIcons.live },
  { id: 'crash', image: IMAGES.gameBanners.crash, icon: IMAGES.gameIcons.crash },
  { id: 'cricket', image: IMAGES.gameBanners.cricket, icon: IMAGES.gameIcons.cricket },
  { id: 'table', image: IMAGES.gameBanners.table, icon: IMAGES.gameIcons.table },
  { id: 'fast', image: IMAGES.gameBanners.fast, icon: IMAGES.gameIcons.fast },
  { id: 'fishing', image: IMAGES.gameBanners.fishing, icon: IMAGES.gameIcons.fishing },
] as const;
export type GameCategory = (typeof gameCategories)[number]['id'];

export interface Game {
  id: string;
  category: GameCategory;
  image: string;
  tag?: 'hot' | 'new';
  /** Provider games only. Our own are named in the locale files under "games". */
  name?: string;
}

const ownGame = (id: keyof typeof IMAGES.games, tag: Game['tag']): Game => ({
  id,
  category: 'cricket',
  tag,
  image: IMAGES.games[id],
});

const toId = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-');

export const games: Game[] = [
  ownGame('superOver', 'hot'),
  ownGame('topOfOff', 'hot'),
  ownGame('wagonWheel', 'hot'),
  ownGame('scorebook', 'new'),
  ownGame('highCatch', 'hot'),
  ownGame('theToss', 'hot'),
  ownGame('middleIt', 'new'),
  ownGame('fieldSetter', 'new'),
  // Provider games show their picture and name, but can't be played yet (T-08)
  ...providerGames.map(([category, name, tag]) => {
    const id = toId(name);
    return { id, category, name, tag, image: providerGameImage(category, id) };
  }),
];

/** Name to show for a game. `t` is from useTranslation('site'). */
export const gameName = (t: (key: string) => string, game: Game) =>
  game.name ?? t(`games.${game.id}.name`);
