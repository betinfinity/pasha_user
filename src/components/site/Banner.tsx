import { cn } from '@/utils';
import { Button } from './Button';
import './Banner.css';

const tones = {
  brand: 'bg-brand text-on-brand',
  dark: 'bg-board text-board-ink',
  accent: 'bg-accent text-on-accent',
};

interface BannerProps {
  tone: keyof typeof tones;
  image: string;
  title: string;
  text: string;
  cta: string;
  to: string;
  /** Rounded, for use inside the page width. */
  panel?: boolean;
}

export function Banner({ tone, image, title, text, cta, to, panel }: BannerProps) {
  return (
    <article className={cn('banner', tones[tone], panel && 'banner-panel')}>
      <div className="banner-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        <Button variant={tone === 'brand' ? 'accent' : 'primary'} to={to}>
          {cta}
        </Button>
      </div>
      <img className="banner-image" src={image} alt="" />
    </article>
  );
}
