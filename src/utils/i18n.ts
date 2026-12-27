import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import siteBn from '@/locales/site/bn.json';
import siteEn from '@/locales/site/en.json';
import siteHi from '@/locales/site/hi.json';

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = i18n.resolvedLanguage ?? lng;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { site: siteEn }, hi: { site: siteHi }, bn: { site: siteBn } },
    defaultNS: 'site',
    fallbackLng: 'en',
    debug: import.meta.env.DEV,
    interpolation: { escapeValue: false }, // React already escapes
    detection: { order: ['localStorage', 'navigator', 'htmlTag'], caches: ['localStorage'] },
  });

export default i18n;
