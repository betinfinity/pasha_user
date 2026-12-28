import type { ReactNode } from 'react';

interface PageHeroProps {
  title: string;
  text: string;
  image: string;
  /** Buttons under the text. */
  children?: ReactNode;
}

/** Charcoal band at the top of a page. */
export function PageHero({ title, text, image, children }: PageHeroProps) {
  return (
    <div className="bg-board text-board-ink">
      <div className="wrap grid items-center gap-6 py-8 md:grid-cols-[3fr_2fr]">
        <div className="grid justify-items-start gap-4">
          <h1 className="text-brand">{title}</h1>
          <p className="max-w-prose">{text}</p>
          {children}
        </div>
        <img src={image} alt="" className="mx-auto max-h-52 w-full rounded-panel object-contain" />
      </div>
    </div>
  );
}
