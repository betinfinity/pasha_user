import { Button } from './Button';
import { GameArt, type ArtName } from './GameArt';
import './Banner.css';

interface BannerProps {
  tone: 'red' | 'green' | 'willow';
  art: ArtName;
  title: string;
  text: string;
  cta: string;
  to: string;
}

export function Banner({ tone, art, title, text, cta, to }: BannerProps) {
  return (
    <article className={`banner banner-${tone}`}>
      <div className="banner-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        <Button variant="secondary" className="banner-cta" to={to}>
          {cta}
        </Button>
      </div>
      <GameArt name={art} />
    </article>
  );
}
