import { Share2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, CopyField } from '@/components/site';
import { useMoney } from '@/hooks/useMoney';
import { useNumber } from '@/hooks/useNumber';
import { useReferral } from '@/hooks/useReferral';
import { cn } from '@/utils';
import { program } from '../data/program';
import { CommissionTiers } from './CommissionTiers';

const { mine } = program;

export function MyReferrals() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const money = useMoney();
  const { code, link, share } = useReferral();
  const progress = ({ done, needed }: { done: number; needed: number }) =>
    `${money(done)} / ${money(needed)}`;
  const amounts = [
    { key: 'freeBonus', value: money(mine.bonus) },
    { key: 'depositRequired', value: progress(mine.deposit) },
    { key: 'turnoverRequired', value: progress(mine.turnover) },
  ];
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:max-w-4xl lg:grid-cols-2 lg:gap-10">
        <CopyField label={t('referral.code')} value={code} />
        <CopyField label={t('referral.link')} value={link} />
      </div>
      <section>
        <h2 className="mb-1 text-xl md:text-2xl">{t('referral.lifetime')}</h2>
        <p className="mb-6 font-medium text-link">
          {t('referral.lifetimeText', { rate: `${number(program.topRate)}%` })}
        </p>
        <CommissionTiers />
      </section>
      <Button variant="accent" className="w-full sm:w-80" onClick={share}>
        {t('referral.invite')}
        <Share2 className="size-5" aria-hidden="true" />
      </Button>
      <section>
        <h2 className="mb-4 text-lg md:text-xl">{t('referral.bonus')}</h2>
        <div className="grid gap-6 lg:max-w-4xl lg:grid-cols-2 lg:gap-16">
          <dl className="grid content-start gap-3">
            {amounts.map(({ key, value }) => (
              <div key={key}>
                <dt className="mb-1">{t(`referral.${key}`)}</dt>
                <dd className="rounded-control bg-sunk px-4 py-2.5 font-bold tabular-nums text-link">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col">
            <h3 className="mb-1 text-base font-normal">{t('referral.status')}</h3>
            <dl className="grid min-h-40 grow grid-cols-2 content-center divide-x-2 divide-dotted divide-ink-soft rounded bg-sunk py-4 text-center">
              {(['invited', 'completed'] as const).map((key) => (
                <div key={key} className="grid content-between gap-3 px-2">
                  <dt className="text-ink-soft">{t(`referral.${key}`)}</dt>
                  <dd
                    className={cn(
                      'text-6xl font-bold tabular-nums',
                      key === 'completed' ? 'text-link' : 'text-ink-soft'
                    )}
                  >
                    {number(mine[key])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mt-5 text-link">{t('referral.note', { amount: money(program.bonus, 0) })}</p>
      </section>
    </div>
  );
}
