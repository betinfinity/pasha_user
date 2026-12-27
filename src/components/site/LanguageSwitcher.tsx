import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

// To add a language: create src/locales/site/<code>.json, register it in src/utils/i18n.ts, add a line here.
const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation('site');
  const current = languages.find((l) => l.code === i18n.resolvedLanguage)?.code ?? 'en';
  return (
    <select
      className="language"
      aria-label={t('nav.language')}
      value={current}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code} lang={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}
