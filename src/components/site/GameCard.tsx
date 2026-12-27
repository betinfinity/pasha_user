import { GameArt, type ArtName } from './GameArt';
import './GameCard.css';

interface GameCardProps {
  art: ArtName;
  image?: string;
  title: string;
  text: string;
  onSelect: () => void;
}

export function GameCard({ art, image, title, text, onSelect }: GameCardProps) {
  return (
    <button type="button" className="game-card" onClick={onSelect}>
      <span className="game-card-picture">
        {image ? <img src={image} alt="" loading="lazy" /> : <GameArt name={art} />}
      </span>
      <span className="game-card-title">{title}</span>
      <span className="game-card-text">{text}</span>
    </button>
  );
}
