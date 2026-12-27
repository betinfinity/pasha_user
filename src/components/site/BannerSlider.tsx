import { useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import './BannerSlider.css';

interface BannerSliderProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
}

/** Swipeable slider built on scroll-snap. items need an `id`; renderItem draws each slide. */
export function BannerSlider<T extends { id: string }>({
  items,
  renderItem,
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
    <section className="slider" aria-label={t('banner.label')}>
      <ul className="slider-track" ref={track} onScroll={onScroll}>
        {/* React 18 only passes `inert` through as a string */}
        {items.map((item, i) => (
          <li key={item.id} {...(i === index ? {} : { inert: '' })}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
      <div className="slider-controls">
        <button type="button" aria-label={t('banner.prev')} onClick={() => go(index - 1)}>
          <Chevron d="M15 5l-7 7 7 7" />
        </button>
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
        <button type="button" aria-label={t('banner.next')} onClick={() => go(index + 1)}>
          <Chevron d="M9 5l7 7-7 7" />
        </button>
      </div>
    </section>
  );
}

const Chevron = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);
