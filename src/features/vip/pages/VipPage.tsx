import { useTranslation } from 'react-i18next';
import { Accordion, AuthButtons, Card, ClaimButton, PageHero, Progress } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { getProgress, vipTiers } from '@/constants/levels';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';

export function VipPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, signedIn } = usePlayer();
  const { level, next } = getProgress(vipTiers, player.earned);
  const tier = vipTiers[level - 1];
  return (
    <>
      <PageHero title={t('vip.title')} text={t('vip.intro')} image={IMAGES.pages.crown}>
        <AuthButtons />
      </PageHero>
      <div className="bg-board-deep py-8 text-board-ink">
        <div className="wrap">
          <h2 className="mb-6 text-center">{t('vip.tiers')}</h2>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-6">
            {vipTiers.map(({ id }) => (
              <li key={id} className="w-24 text-center font-medium md:w-32">
                <img src={IMAGES.vip[id]} alt="" className="mb-2 h-auto w-full" />
                {t(`vip.${id}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap section grid gap-8">
        {signedIn && (
          <Card>
            <h2 className="mb-3 text-xl md:text-xl">
              {t('vip.yours')}: {tier ? t(`vip.${tier.id}`) : t('vip.member')}
            </h2>
            <Progress label={t('vip.progress')} value={player.earned} max={next} />
          </Card>
        )}
        <section className="min-w-0">
          <h2 className="mb-4">{t('vip.benefits')}</h2>
          <Card className="overflow-x-auto p-0">
            <table className="w-full min-w-[30rem] text-left">
              <thead className="bg-board text-board-ink">
                <tr>
                  <th className="p-3">{t('vip.tier')}</th>
                  <th className="p-3">{t('vip.earned')}</th>
                  <th className="p-3">{t('vip.bonus')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {vipTiers.map(({ id, earned, bonus }, i) => (
                  <tr key={id}>
                    <th scope="row" className="p-3">
                      <span className="flex items-center gap-3">
                        <img src={IMAGES.vip[id]} alt="" className="size-9" />
                        {t(`vip.${id}`)}
                      </span>
                    </th>
                    <td className="p-3 tabular-nums">{number(earned)}</td>
                    <td className="p-3">
                      {signedIn && i < level ? (
                        <ClaimButton claim={`vip:${id}`} historyKey="vip" amount={bonus} />
                      ) : (
                        t('levels.bonus', { coins: number(bonus) })
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
        <section className="min-w-0">
          <h2 className="mb-4">{t('info.faq.title')}</h2>
          <Card className="py-1">
            <Accordion items={t('vip.faq', { returnObjects: true }) as []} />
          </Card>
        </section>
      </div>
    </>
  );
}
