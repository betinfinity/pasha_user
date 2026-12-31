import { cn } from '@/utils';
import type { Promotion } from '../data/promotions';

/** The title is always written next to it, so the picture itself is decorative. */
export function PromotionBanner({
  promotion: { image, contain },
  className,
}: {
  promotion: Promotion;
  className?: string;
}) {
  return (
    <img
      src={image}
      alt=""
      className={cn(
        'aspect-[27/10] w-full bg-board',
        contain ? 'object-contain py-3' : 'object-cover object-right',
        className
      )}
    />
  );
}
