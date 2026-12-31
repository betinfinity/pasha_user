import { useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Card, PageHero, Select } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { rewards } from '../data/rewards';

export function RewardsPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record, signedIn } = usePlayer();
  const [sort, setSort] = useState('low');
  const shown = [...rewards].sort((a, b) =>
    sort === 'low' ? a.price - b.price : b.price - a.price
  );
  return (
    <>
      <PageHero title={t('nav.rewards')} text={t('rewards.intro')} image={IMAGES.pages.gift}>
        {signedIn && (
          <p>
            {t('board.coins')} <strong className="text-xl">{number(player.coins)}</strong>
          </p>
        )}
        <AuthButtons />
        <Button variant="accent" to="/wheel">
          {t('wheel.title')}
        </Button>
      </PageHero>
      <div className="wrap section">
        <Select
          label={t('rewards.sort')}
          className="mb-5 max-w-60"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          options={['low', 'high'].map((value) => ({ value, label: t(`rewards.${value}`) }))}
        />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {shown?.map(({ id, price }) => {
            const claim = `reward:${id}`;
            const missing = price - player.coins;
            return (
              <li key={id}>
                <Card className="flex h-full flex-col overflow-hidden p-0">
                  <img
                    src={IMAGES.rewards[id]}
                    alt=""
                    className="aspect-[8/5] w-full object-cover"
                  />
                  <div className="flex grow flex-col items-start gap-2 p-4">
                    <h2 className="text-lg md:text-xl">{t(`rewards.${id}`)}</h2>
                    <p className="mt-auto font-bold">
                      {t('levels.coins', { coins: number(price) })}
                    </p>
                    {signedIn &&
                      (player.claimed.includes(claim) ? (
                        <p className="py-2 text-sm font-bold text-success">{t('rewards.owned')}</p>
                      ) : missing > 0 ? (
                        <p className="py-2 text-sm text-ink-soft">
                          {t('rewards.missing', { coins: number(missing) })}
                        </p>
                      ) : (
                        <Button
                          size="s"
                          aria-label={`${t('rewards.get')}: ${t(`rewards.${id}`)}`}
                          onClick={() => {
                            record({ key: 'reward', amount: -price, claim });
                            toast.success(t('rewards.added', { item: t(`rewards.${id}`) }));
                          }}
                        >
                          {t('rewards.get')}
                        </Button>
                      ))}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
