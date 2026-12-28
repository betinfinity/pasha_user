import { Coins, Dices, UserPlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, PictureLink } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useIsAuthenticated } from '@/hooks/redux';
import { useNumber } from '@/hooks/useNumber';
import { cn } from '@/utils';

const steps = [
  { key: 'account', Icon: UserPlus },
  { key: 'play', Icon: Dices },
  { key: 'coins', Icon: Coins },
];

/** Strip that explains how to start. Hidden once signed in. */
export function JoinSteps() {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  if (useIsAuthenticated()) return null;
  // The picture has English text that is too small to read on phones
  const picture = i18n.resolvedLanguage === 'en';
  return (
    <>
      {picture && (
        <PictureLink
          image={IMAGES.home.register}
          alt="Create your account now and join the No. 1 platform. 1: create an account. 2: make a deposit. 3: start winning big"
          to="/register"
          className="hidden lg:block"
        />
      )}
      <section
        className={cn(
          'grid overflow-hidden bg-board text-board-ink md:grid-cols-[2fr_5fr]',
          picture && 'lg:hidden'
        )}
        aria-labelledby="join-title"
      >
        <div className="grid content-center justify-items-start gap-2 bg-brand p-5 text-on-brand">
          <h2 id="join-title" className="text-xl md:text-2xl">
            {t('join.title')}
          </h2>
          <Button variant="accent" size="s" to="/register">
            {t('nav.register')}
          </Button>
        </div>
        <ol className="grid gap-4 p-5 sm:grid-cols-3">
          {steps.map(({ key, Icon }, i) => (
            <li key={key} className="flex items-center gap-3">
              <Icon className="size-9 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-sm font-medium">
                <span className="mb-1 inline-block bg-brand px-2 text-xs font-bold text-on-brand">
                  {t('join.step', { n: number(i + 1) })}
                </span>
                <p>{t(`join.${key}`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
