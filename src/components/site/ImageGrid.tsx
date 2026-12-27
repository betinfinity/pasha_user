import type { CSSProperties, ReactNode } from 'react';
import './ImageGrid.css';

interface ImageGridProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  min?: string;
}

/** Responsive grid for any picture cards. `min` is the smallest column width. */
export function ImageGrid<T extends { id: string }>({
  items,
  renderItem,
  min = '15rem',
}: ImageGridProps<T>) {
  return (
    <ul className="image-grid" style={{ '--min': min } as CSSProperties}>
      {items.map((item) => (
        <li key={item.id}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
