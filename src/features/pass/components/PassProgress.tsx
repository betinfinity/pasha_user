import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Progress } from '@/components/site';
import { getProgress, passLevels } from '@/constants/levels';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';

const hexagon = '[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]';

/** The player's level and the way to the next one. Visitors get the login buttons instead. */
export function PassProgress() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, signedIn } = usePlayer();
  const earned = signedIn ? player.earned : 0;
  const { level, next } = getProgress(passLevels, earned);
  const nextLevel = Math.min(level + 1, passLevels.length);
  return (
    <section className="flex flex-col gap-4 rounded-[1.25rem] border border-white bg-[#1a1a1a] p-4 text-sm font-medium text-white">
      <h2 className="text-center text-sm md:text-sm">{t('pass.yours')}</h2>
      <p
        className={`mx-auto grid h-[4.25rem] w-[3.75rem] place-items-center bg-brand text-3xl font-bold text-on-brand ${hexagon}`}
      >
        <span className="sr-only">{t('pass.level', { n: number(level) })}</span>
        <span aria-hidden="true">{number(level)}</span>
      </p>
      <div>
        <Progress label={t('pass.progress')} value={earned} max={next} hideValue />
        <div className="mt-2 flex justify-between gap-2 tabular-nums">
          <span>{t('pass.level', { n: number(level) })}</span>
          <span>
            {number(Math.min(earned, next))} / {number(next)}
          </span>
          <span>{t('pass.level', { n: number(nextLevel) })}</span>
        </div>
      </div>
      <p className="mt-auto">{t(signedIn ? 'pass.depositHint' : 'pass.loginHint')}</p>
      {signedIn ? (
        <Button variant="accent" size="s" block to="/account/deposit" className="uppercase">
          {t('pass.deposit')}
        </Button>
      ) : (
        <AuthButtons />
      )}
    </section>
  );
}
