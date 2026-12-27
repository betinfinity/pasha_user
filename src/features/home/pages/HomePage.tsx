import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Banner } from '@/components/site/Banner';
import { BannerSlider } from '@/components/site/BannerSlider';
import { Button } from '@/components/site/Button';
import { GameArt, type ArtName } from '@/components/site/GameArt';
import { GameCard } from '@/components/site/GameCard';
import { ImageGrid } from '@/components/site/ImageGrid';
import { Input } from '@/components/site/Input';
import { MatchRow } from '../components/MatchRow';
import { Modal } from '@/components/site/Modal';
import { NextBall } from '../components/NextBall';
import { Tabs } from '@/components/site/Tabs';
import { useIsAuthenticated } from '@/hooks/redux';
import { banners } from '../data/banners';
import { gameCategories, games, type GameCategory } from '../data/games';
import { matches, matchStatuses, type MatchStatus } from '../data/matches';
import './HomePage.css';

export function HomePage() {
  const { t } = useTranslation('site');
  return (
    <>
      <div className="wrap home-top">
        <NextBall />
        <BannerSlider
          items={banners}
          renderItem={(b) => (
            <Banner
              tone={b.tone}
              art={b.art}
              to={b.to}
              title={t(`banner.${b.id}.title`)}
              text={t(`banner.${b.id}.text`)}
              cta={t(`banner.${b.id}.cta`)}
            />
          )}
        />
      </div>
      <Matches />
      <Games />
    </>
  );
}

function Matches() {
  const { t } = useTranslation('site');
  const [status, setStatus] = useState<MatchStatus>('live');
  return (
    <section id="matches" className="section wrap">
      <h2 className="section-title">{t('matches.title')}</h2>
      <Tabs
        label={t('matches.title')}
        value={status}
        onChange={setStatus}
        items={matchStatuses.map((s) => ({ value: s, label: t(`matches.${s}`) }))}
      />
      <ul className="match-list">
        {matches
          .filter((m) => m.status === status)
          .map((m) => (
            <MatchRow key={m.id} match={m} />
          ))}
      </ul>
    </section>
  );
}

function Games() {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  const [category, setCategory] = useState<GameCategory>('all');
  const [query, setQuery] = useState('');
  const [openGame, setOpenGame] = useState<ArtName | null>(null);
  const needle = query.trim().toLowerCase();
  const shown = games.filter(
    (g) =>
      (category === 'all' || g.category === category) &&
      t(`games.${g.id}.name`).toLowerCase().includes(needle)
  );
  const showAll = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section id="games" className="section wrap">
      <h2 className="section-title">{t('games.title')}</h2>
      <div className="games-filter">
        <Tabs
          label={t('games.title')}
          value={category}
          onChange={setCategory}
          items={gameCategories.map((c) => ({ value: c, label: t(`games.${c}`) }))}
        />
        <Input
          label={t('games.search')}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {shown.length ? (
        <ImageGrid
          items={shown}
          renderItem={(g) => (
            <GameCard
              art={g.id}
              image={g.image}
              title={t(`games.${g.id}.name`)}
              text={t(`games.${g.id}.text`)}
              onSelect={() => setOpenGame(g.id)}
            />
          )}
        />
      ) : (
        <div className="games-empty">
          <p>{t('games.none', { query: query.trim() })}</p>
          <Button variant="secondary" onClick={showAll}>
            {t('games.showAll')}
          </Button>
        </div>
      )}
      <Modal
        open={Boolean(openGame)}
        title={openGame ? t(`games.${openGame}.name`) : ''}
        onClose={() => setOpenGame(null)}
      >
        {openGame && (
          <>
            <GameArt name={openGame} />
            <p>{t(`games.${openGame}.text`)}</p>
            {isAuthenticated && <p>{t('games.soon')}</p>}
            <div className="modal-actions">
              {!isAuthenticated && <Button to="/login">{t('games.loginToPlay')}</Button>}
              <Button variant="secondary" onClick={() => setOpenGame(null)}>
                {t('games.close')}
              </Button>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
}
