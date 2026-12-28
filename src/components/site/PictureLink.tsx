import { Link } from 'react-router-dom';
import { cn } from '@/utils';

export interface PictureLinkProps {
  image: string;
  /** The words drawn on the picture. They are English, like the picture. */
  alt: string;
  to: string;
  className?: string;
}

/** A banner whose text is part of the picture, so it is never cropped. */
export function PictureLink({ image, alt, to, className }: PictureLinkProps) {
  return (
    <Link to={to} className={cn('block', className)}>
      <img src={image} alt={alt} lang="en" className="h-full w-full object-contain" />
    </Link>
  );
}
