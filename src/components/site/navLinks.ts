import { gameCategories, games, type Game } from '@/constants/games';
import { IMAGES } from '@/constants/images';

interface PanelTile {
  id: string;
  image: string;
  /** Translation key of the name under the picture, or `name` for the name itself. */
  label: string;
  name?: string;
  to: string;
}
interface NavItem {
  key: string;
  to: string;
  tag?: 'new' | 'hot';
  /** false: only in the drawer and footer, to keep the wide menu bar on one line. */
  inBar?: boolean;
  /** Pictures shown in the popup when the link is hovered or focused. */
  panel?: PanelTile[];
}

const tiles = (images: Record<string, string>, group: string): PanelTile[] =>
  Object.entries(images).map(([id, image]) => ({
    id,
    image,
    label: `${group}.${id}`,
    to: `/${group}`,
  }));

/** Most tiles in one popup. The page itself lists every game. */
const MAX_TILES = 12;

const gameTiles = (page: string, list: Game[]): PanelTile[] =>
  list.slice(0, MAX_TILES).map(({ id, image, name }) => ({
    id,
    image,
    name,
    label: `games.${id}.name`,
    to: `${page}?game=${id}`,
  }));

/** Main menu, in order. Labels are in src/locales/site under "nav". */
export const navLinks: NavItem[] = [
  { key: 'home', to: '/', inBar: false },
  { key: 'games', to: '/games', inBar: false },
  ...gameCategories.map(({ id }) => ({
    key: id,
    to: `/games/${id}`,
    tag: id === 'fast' ? ('new' as const) : undefined,
    panel: gameTiles(
      `/games/${id}`,
      games.filter((g) => g.category === id)
    ),
  })),
  { key: 'matches', to: '/matches' },
  { key: 'promotions', to: '/promotions' },
  { key: 'pass', to: '/pass', tag: 'hot' },
  { key: 'referral', to: '/referral', tag: 'hot' },
  { key: 'vip', to: '/vip', tag: 'new', panel: tiles(IMAGES.vip, 'vip') },
  { key: 'affiliate', to: '/affiliate' },
  {
    key: 'rewards',
    to: '/rewards',
    tag: 'new',
    panel: tiles(IMAGES.rewards, 'rewards'),
  },
  { key: 'lottery', to: '/lottery', tag: 'new' },
];
export const infoLinks = ['faq', 'about', 'contact', 'responsible', 'terms'] as const;
