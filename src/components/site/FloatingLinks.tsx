import { FerrisWheel, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const round = 'grid size-12 place-items-center rounded-full shadow-lg hover:scale-105 md:size-14';

/** Round shortcuts at the right edge: the daily wheel and contact. */
export function FloatingLinks() {
  const { t } = useTranslation('site');
  return (
    <div className="fixed bottom-20 right-2 z-[5] grid gap-4 md:bottom-6 md:right-4" data-floating>
      <Link
        to="/wheel"
        className={`${round} border-4 border-brand bg-success text-surface`}
        aria-label={t('wheel.title')}
      >
        <FerrisWheel className="size-6" aria-hidden="true" />
      </Link>
      <Link
        to="/info/contact"
        className={`${round} bg-brand text-on-brand`}
        aria-label={t('info.contact.title')}
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </Link>
    </div>
  );
}
