import type { ReactNode } from 'react';
import { Share2, Trophy, UserRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Button, Card, Progress } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { getProgress, passLevels, vipTiers } from '@/constants/levels';
import { sampleWallet } from '@/constants/wallet';
import { useCurrentUser } from '@/hooks/redux';
import { useMoney } from '@/hooks/useMoney';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { useReferral } from '@/hooks/useReferral';

const iconCircle = 'grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink-soft';

/** Player summary beside the account pages; below them on phones. */
export function AccountSidebar() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const money = useMoney();
  const user = useCurrentUser();
  const { player } = usePlayer();
  const { code, share } = useReferral();
  const pass = getProgress(passLevels, player.earned);
  const tier = vipTiers[getProgress(vipTiers, player.earned).level - 1];
  const { turnover, referral } = sampleWallet;
  return (
    <Card className="grid content-start gap-3 max-md:order-last md:p-4 xl:p-5 2xl:text-lg 2xl:leading-snug">
      <p className="text-lg font-medium 2xl:text-xl">{t('account.hello')}</p>
      <Box className="flex items-center gap-3">
        <span className={iconCircle}>
          <UserRound className="size-5" aria-hidden="true" />
        </span>
        <span className="truncate font-medium text-link">{user?.username ?? user?.name}</span>
      </Box>
      <Box>
        <p className="mb-3 flex items-center gap-3 font-medium">
          <span className={iconCircle}>
            <Trophy className="size-5" aria-hidden="true" />
          </span>
          <span>
            {t('nav.pass')}{' '}
            <span className="text-link">{t('pass.level', { n: number(pass.level) })}</span>
          </span>
        </p>
        <Progress label={t('pass.progress')} value={player.earned} max={pass.next} />
      </Box>
      <Box>
        <img
          src={tier ? IMAGES.vip[tier.id] : IMAGES.vip.member}
          alt=""
          className="mb-2 size-12 object-contain"
        />
        <p className="mb-3 font-medium">
          {t('nav.vip')}{' '}
          <span className="uppercase text-link">
            {tier ? t(`vip.${tier.id}`) : t('vip.member')}
          </span>
        </p>
        <div className="mb-1 h-1.5 rounded-full bg-brand" />
        <p className="mb-3 text-sm">{t('account.depositDone')}</p>
        <Progress
          label={t('account.turnover')}
          showLabel
          value={turnover.done}
          max={turnover.needed}
        />
      </Box>
      <hr className="my-2 border-line" />
      <Box className="grid gap-1">
        <p className="font-medium">{t('account.rewardCoins')}</p>
        <p className="mb-2 font-medium tabular-nums text-link" data-coins>
          {number(player.coins)}
        </p>
        <Button size="s" block to="/rewards" className="rounded-full uppercase">
          {t('account.toRewards')}
        </Button>
      </Box>
      <Box className="grid gap-1">
        <p className="font-medium">{t('account.referralWallet')}</p>
        <p className="mb-2 font-medium tabular-nums text-link">{money(referral)}</p>
        <Button
          size="s"
          block
          className="rounded-full uppercase"
          onClick={() => toast(t(referral ? 'common.notReady' : 'account.nothingToRedeem'))}
        >
          {t('account.redeem')}
        </Button>
        <p className="my-3 text-sm">{t('account.referralText')}</p>
        <p className="break-all rounded-control bg-line p-3 font-medium text-link dark:text-ink">
          {code}
        </p>
        <Button size="s" block variant="accent" aria-label={t('account.share')} onClick={share}>
          <Share2 className="size-5" aria-hidden="true" />
        </Button>
      </Box>
    </Card>
  );
}

function Box({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={`min-w-0 rounded-panel bg-sunk p-4 ${className ?? ''}`}>{children}</div>;
}
