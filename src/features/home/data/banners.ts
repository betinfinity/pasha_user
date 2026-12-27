import type { ArtName } from '@/components/site/GameArt';

interface BannerItem {
  id: string;
  art: ArtName;
  tone: 'red' | 'green' | 'willow';
  to: string;
}

export const banners: BannerItem[] = [
  { id: 'superOver', art: 'superOver', tone: 'red', to: '/#games' },
  { id: 'fixtures', art: 'fieldSetter', tone: 'green', to: '/#matches' },
  { id: 'join', art: 'theToss', tone: 'willow', to: '/register' },
];
