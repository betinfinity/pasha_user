import { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { IMAGES } from '@/constants/images';
import { Modal } from './Modal';

interface Language {
  code: string;
  label: string;
  /** Without one, a globe is shown: English isn't tied to a country here. */
  flag?: string;
}

// To add a language: create src/locales/site/<code>.json, register it in src/utils/i18n.ts, add a line here.
const english: Language = { code: 'en', label: 'English' };
const languages: Language[] = [
  english,
  { code: 'hi', label: 'हिन्दी', flag: IMAGES.flags.india },
  { code: 'bn', label: 'বাংলা', flag: IMAGES.flags.bangladesh },
];

/** Button with the current flag. Opens a dialog to choose the language. */
export function LanguageSwitcher() {
  const { t, i18n } = useTranslation('site');
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === i18n.resolvedLanguage) ?? english;
  const choose = (code: string) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };
  return (
    <>
      <button
        type="button"
        className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-line py-1 pl-1 pr-2 text-ink md:min-h-11 md:gap-2 md:pr-3"
        aria-haspopup="dialog"
        aria-label={`${t('nav.language')}: ${current.label}`}
        title={t('nav.language')}
        onClick={() => setOpen(true)}
      >
        <Flag language={current} className="size-8 md:size-9" />
        <ChevronDown className="size-4" strokeWidth={3} aria-hidden="true" />
      </button>
      <Modal open={open} title={t('nav.language')} onClose={() => setOpen(false)} closeButton>
        <ul className="grid gap-4">
          {languages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                className="group grid w-full grid-cols-[2.75rem_3rem_minmax(0,1fr)] items-center gap-3 text-ink"
                aria-pressed={language === current}
                onClick={() => choose(language.code)}
              >
                <Flag language={language} className="size-11" />
                <span className="font-medium uppercase text-ink-soft" aria-hidden="true">
                  {language.code}
                </span>
                <span
                  lang={language.code}
                  className="grid min-h-12 place-items-center rounded border border-line font-bold uppercase group-hover:bg-sunk group-aria-pressed:border-brand group-aria-pressed:bg-brand/20"
                >
                  {language.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}

function Flag({ language: { flag }, className }: { language: Language; className: string }) {
  if (flag) return <img src={flag} alt="" className={`${className} rounded-full shadow`} />;
  return (
    <span
      className={`${className} grid place-items-center rounded-full bg-accent text-on-accent`}
      aria-hidden="true"
    >
      <Globe className="size-3/5" />
    </span>
  );
}
