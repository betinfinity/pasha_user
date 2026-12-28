import { Flame } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { cn } from '@/utils';
import './GameCard.css';

export interface GameCardProps {
  image: string;
  title: string;
  /** Small line under the title. */
  text?: string;
  /** Label on the corner of the picture. */
  tag?: 'hot' | 'new';
  /** wide: home page. square: game pages, with the name centred. */
  shape?: 'wide' | 'square';
  /** Show the whole picture over a blurred copy. For art with a title drawn on it. */
  whole?: boolean;
  /** Give a link or a click handler. */
  to?: string;
  onSelect?: () => void;
}

export function GameCard({
  image,
  title,
  text,
  tag,
  shape = 'wide',
  whole,
  to,
  onSelect,
}: GameCardProps) {
  const { t } = useTranslation('site');
  const className = cn('game-card', shape === 'square' && 'game-card-square');
  const content = (
    <>
      <span className="game-card-frame">
        <span className="game-card-picture">
          {whole && <img className="game-card-backdrop" src={image} alt="" loading="lazy" />}
          <img
            className={whole ? 'game-card-whole' : undefined}
            src={image}
            alt=""
            loading="lazy"
          />
        </span>
        {tag && (
          <span className={`game-card-tag game-card-${tag}`}>
            {tag === 'hot' && (
              <Flame className="size-3.5 fill-brand text-brand" aria-hidden="true" />
            )}
            {t(`nav.${tag}`)}
          </span>
        )}
      </span>
      <span className="game-card-title">{title}</span>
      {text && <span className="game-card-text">{text}</span>}
    </>
  );
  if (to)
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  return (
    <button type="button" className={className} onClick={onSelect}>
      {content}
    </button>
  );
}
