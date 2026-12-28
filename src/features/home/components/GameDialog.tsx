import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@/components/site';
import { gameName, type Game } from '@/constants/games';
import { useIsAuthenticated } from '@/hooks/redux';

/** Details of one game. */
export function GameDialog({ game, onClose }: { game: Game | null; onClose: () => void }) {
  const { t } = useTranslation('site');
  const isAuthenticated = useIsAuthenticated();
  return (
    <Modal open={Boolean(game)} title={game ? gameName(t, game) : ''} onClose={onClose}>
      {game && (
        <>
          <img className="modal-image" src={game.image} alt="" />
          <p>{t(game.name ? `browse.${game.category}` : `games.${game.id}.text`)}</p>
          {(isAuthenticated || game.name) && <p>{t('games.soon')}</p>}
          <div className="modal-actions">
            {!isAuthenticated && !game.name && (
              <Button to="/login">{t('games.loginToPlay')}</Button>
            )}
            <Button variant="secondary" onClick={onClose}>
              {t('games.close')}
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}
