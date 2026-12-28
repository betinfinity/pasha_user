import { IMAGES } from '@/constants/images';

/** The name as a picture. Use onDark on bars that are dark in both themes. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const size = 'h-auto w-28 md:w-40';
  return (
    <span className="inline-flex items-center">
      {!onDark && <img src={IMAGES.logo} alt="Babu88" className={`${size} dark:hidden`} />}
      <img
        src={IMAGES.logoOnDark}
        alt="Babu88"
        className={onDark ? size : `${size} hidden dark:block`}
      />
    </span>
  );
}
