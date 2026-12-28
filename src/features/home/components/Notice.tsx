import { useTranslation } from 'react-i18next';
import './Notice.css';

/** Moving line of text. Stops on hover, and stays still when the device asks for less motion. */
export function Notice() {
  const { t } = useTranslation('site');
  return (
    <div className="notice">
      <p>
        <span className="text-brand">{t('home.welcome')}</span> {t('footer.about')}
      </p>
    </div>
  );
}
