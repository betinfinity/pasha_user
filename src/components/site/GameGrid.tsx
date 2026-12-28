import { GameCard, type GameCardProps } from './GameCard';

export type GameGridItem = Omit<GameCardProps, 'shape'> & { id: string };

/** Game cards, five to a row on wide screens. Use this wherever games are listed. */
export function GameGrid({
  items,
  shape,
}: {
  items: GameGridItem[];
  shape?: GameCardProps['shape'];
}) {
  return (
    <ul
      className={
        shape === 'square'
          ? 'grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-10 lg:px-6'
          : 'grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-5'
      }
    >
      {items.map(({ id, ...card }) => (
        <li key={id}>
          <GameCard {...card} shape={shape} />
        </li>
      ))}
    </ul>
  );
}
