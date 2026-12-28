import { useTranslation } from 'react-i18next';
import { GameGrid, type GameGridItem } from '@/components/site';
import { gameName, games } from '@/constants/games';
import { IMAGES } from '@/constants/images';

/** Games tagged hot, the wheel and the lottery, five to a row. */
export function HotGames() {
  const { t } = useTranslation('site');
  const cards: GameGridItem[] = [
    ...games
      .filter((g) => g.tag === 'hot')
      .map((g) => ({
        id: g.id,
        image: g.image,
        title: gameName(t, g),
        text: t(`nav.${g.category}`),
        tag: g.tag,
        whole: Boolean(g.name),
        to: `/games?game=${g.id}`,
      })),
    {
      id: 'wheel',
      image: IMAGES.home.wheel,
      whole: true,
      title: t('wheel.title'),
      text: t('nav.rewards'),
      tag: 'hot',
      to: '/wheel',
    },
    {
      id: 'lottery',
      image: IMAGES.pages.ticket,
      title: t('lottery.title'),
      text: t('nav.lottery'),
      tag: 'new',
      to: '/lottery',
    },
  ];
  return (
    <section aria-labelledby="hot-games">
      <h2 id="hot-games" className="mb-3 text-xl font-medium md:text-2xl">
        {t('home.hotGames')}
      </h2>
      <GameGrid items={cards} />
    </section>
  );
}
