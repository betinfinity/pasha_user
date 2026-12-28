import type { PictureLinkProps } from '@/components/site';
import { IMAGES } from '@/constants/images';

/** Wide pictures at the top, 1920x380. */
export const banners: (PictureLinkProps & { id: string })[] = [
  {
    id: 'galleGallants',
    image: IMAGES.home.galleGallants,
    alt: 'Babu88, proud sponsor of Galle Gallants',
    to: '/games/cricket',
  },
  {
    id: 'superAce',
    image: IMAGES.home.superAce,
    alt: 'Exclusive new game: Super Ace 1000',
    to: '/games/slots?game=super-ace-1000',
  },
  { id: 'pass', image: IMAGES.home.pass, alt: 'Exclusive Betting Pass', to: '/pass' },
  {
    id: 'antwerpAnchors',
    image: IMAGES.home.antwerpAnchors,
    alt: 'Babu88, proud sponsor of Antwerp Anchors',
    to: '/games/cricket',
  },
  {
    id: 'commission',
    image: IMAGES.home.commission,
    alt: '40% commission starts here. Join the Babu88 agent team',
    to: '/affiliate',
  },
];

/** Rounded banner in the middle of the page. Text is the page's own title and intro. */
export const features = [
  { id: 'vip', image: IMAGES.pages.crown, to: '/vip', cta: 'nav.vip' },
  { id: 'lottery', image: IMAGES.pages.ticket, to: '/lottery', cta: 'lottery.get' },
];
