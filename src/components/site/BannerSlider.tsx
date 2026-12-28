import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import './BannerSlider.css';

interface BannerSliderProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  /** Name read out by screen readers. */
  label: string;
  arrows?: boolean;
}

/** Swipeable slider built on scroll-snap. items need an `id`; renderItem draws each slide. */
export function BannerSlider<T extends { id: string }>({
  items,
  renderItem,
  label,
  arrows = true,
}: BannerSliderProps<T>) {
  const { t } = useTranslation('site');
  const number = useNumber();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: ((i + items.length) % items.length) * el.clientWidth });
  };
  const onScroll = () => {
    const el = track.current;
    if (el?.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <section className="slider" aria-label={label}>
      <ul className="slider-track" ref={track} onScroll={onScroll}>
        {/* React 18 only passes `inert` through as a string */}
        {items.map((item, i) => (
          <li key={item.id} {...(i === index ? {} : { inert: '' })}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
      {arrows && (
        <>
          <button
            type="button"
            className="slider-arrow left-3"
            aria-label={t('banner.prev')}
            onClick={() => go(index - 1)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="slider-arrow right-3"
            aria-label={t('banner.next')}
            onClick={() => go(index + 1)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      )}
      <div className={arrows ? 'slider-dots' : 'slider-dots slider-dots-start'}>
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="slider-dot"
            aria-label={t('banner.goTo', { n: number(i + 1) })}
            aria-current={i === index || undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
