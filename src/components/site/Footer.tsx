import { useTranslation } from 'react-i18next';
import { Logo } from './Logo';
import './Footer.css';

export function Footer() {
  const { t } = useTranslation('site');
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <Logo />
        <div>
          <p>{t('footer.about')}</p>
          <p>{t('footer.adult')}</p>
        </div>
      </div>
    </footer>
  );
}
