import { useEffect, useState } from 'react';
import { sponsorships } from '@/constants/footer';
import { cn } from '@/utils';

const SECONDS = 2.5;

/**
 * Sponsored teams beside the logo, one at a time. Decorative: the footer lists them by name.
 * Hidden on the smallest phones and on tablets, where the header has no room.
 */
export function TeamLogos() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % sponsorships.length), SECONDS * 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span
      className="relative ml-2 size-9 shrink-0 border-l border-ink max-[379px]:hidden md:max-lg:hidden lg:ml-4 lg:h-14 lg:w-[4.5rem]"
      aria-hidden="true"
      data-teams
    >
      {/* All are loaded at once, so a change never shows an empty space */}
      {sponsorships.map(({ name, image }, i) => (
        <img
          key={name}
          src={image}
          alt=""
          className={cn(
            'absolute inset-y-0 right-0 h-full w-[calc(100%-0.5rem)] object-contain transition-opacity duration-500 lg:w-14',
            i !== index && 'opacity-0'
          )}
        />
      ))}
    </span>
  );
}
