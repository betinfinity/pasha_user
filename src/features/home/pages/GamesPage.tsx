import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { GameBrowser } from '@/components/site';
import { gameCategories, gameName, games, type Game } from '@/constants/games';
import { IMAGES } from '@/constants/images';
import { GameDialog } from '../components/GameDialog';

/** /games shows every game, /games/slots one category. All of them share this page. */
export function GamesPage() {
  const { t } = useTranslation('site');
  const { category: param } = useParams();
  const category = gameCategories.find((c) => c.id === param);
  const [openGame, setOpenGame] = useState<Game | null>(null);
  // Menu and home page links open a game with ?game=superOver
  const wanted = useSearchParams()[0].get('game');
  const { key } = useLocation();
  useEffect(() => setOpenGame(games.find((g) => g.id === wanted) ?? null), [wanted, key]);
  if (param && !category) return <Navigate to="/games" replace />;

  const id = category?.id ?? 'all';
  return (
    <>
      <GameBrowser
        key={id}
        banner={{
          image: category?.image ?? IMAGES.gameBanners.all,
          title: category ? t(`nav.${id}`) : t('games.title'),
          subtitle: t(`browse.${id}`),
          text: t('browse.free'),
        }}
        filters={[
          { to: '/games', label: t('games.all') },
          ...gameCategories.map((c) => ({
            to: `/games/${c.id}`,
            label: t(`nav.${c.id}`),
            image: c.icon,
          })),
        ]}
        items={games
          .filter((g) => !category || g.category === category.id)
          .map((g) => ({
            id: g.id,
            image: g.image,
            title: gameName(t, g),
            tag: g.tag,
            whole: Boolean(g.name),
            onSelect: () => setOpenGame(g),
          }))}
      />
      <GameDialog game={openGame} onClose={() => setOpenGame(null)} />
    </>
  );
}
