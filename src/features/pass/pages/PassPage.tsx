import { useTranslation } from 'react-i18next';
import { AuthButtons, Card, ClaimButton, PageHero, Progress } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { getProgress, passLevels } from '@/constants/levels';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { cn } from '@/utils';

export function PassPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, signedIn } = usePlayer();
  const earned = signedIn ? player.earned : 0;
  const { level, next } = getProgress(passLevels, earned);
  return (
    <>
      <PageHero title={t('nav.pass')} text={t('pass.intro')} image={IMAGES.offers.pass}>
        <AuthButtons />
      </PageHero>
      <div className="wrap section grid gap-6">
        {signedIn && (
          <Card>
            <h2 className="mb-3 text-xl md:text-xl">{t('pass.level', { n: number(level) })}</h2>
            <Progress label={t('pass.progress')} value={earned} max={next} />
          </Card>
        )}
        <h2>{t('pass.levels')}</h2>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {passLevels.map((l, i) => {
            const reached = signedIn && i < level;
            return (
              <li key={l.earned}>
                <Card
                  className={cn(
                    'grid h-full content-between justify-items-center gap-2 border-2 border-transparent text-center',
                    reached && 'border-brand'
                  )}
                >
                  <h3 className="text-base">{t('pass.level', { n: number(i + 1) })}</h3>
                  <p className="text-sm text-ink-soft">
                    {t('levels.needs', { coins: number(l.earned) })}
                  </p>
                  {reached ? (
                    <ClaimButton claim={`pass:${i + 1}`} historyKey="pass" amount={l.bonus} />
                  ) : (
                    <p className="py-2 text-sm font-bold">
                      {t('levels.bonus', { coins: number(l.bonus) })}
                    </p>
                  )}
                </Card>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
