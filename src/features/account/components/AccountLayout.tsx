import { useTranslation } from 'react-i18next';
import { NavLink, Outlet } from 'react-router-dom';
import { Button, Card, Progress } from '@/components/site';
import { getProgress, passLevels, vipTiers } from '@/constants/levels';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { clearAuth } from '@/store';
import { messages } from '../data/messages';

const pages = ['profile', 'history', 'inbox', 'voucher'];

/** Tabs and player summary around every account page. */
export function AccountLayout() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const user = useCurrentUser();
  const dispatch = useAppDispatch();
  const { player } = usePlayer();
  const pass = getProgress(passLevels, player.earned);
  const vip = getProgress(vipTiers, player.earned);
  const tier = vipTiers[vip.level - 1];
  const unread = messages.filter((id) => !player.claimed.includes(`read:${id}`)).length;
  return (
    <div className="wrap section grid gap-4">
      <Card className="p-2">
        <nav aria-label={t('nav.account')} className="flex flex-wrap gap-1">
          {pages.map((page) => (
            <NavLink
              key={page}
              to={`/account/${page}`}
              className="flex min-h-10 items-center rounded-full px-4 text-ink no-underline hover:bg-sunk aria-[current=page]:bg-brand aria-[current=page]:font-bold aria-[current=page]:text-on-brand"
            >
              {t(`account.${page}`)}
              {page === 'inbox' && unread > 0 && ` (${number(unread)})`}
            </NavLink>
          ))}
        </nav>
      </Card>
      <div className="grid items-start gap-4 md:grid-cols-[15rem_1fr]">
        <Card className="grid gap-4 max-md:order-last">
          <p className="truncate text-lg font-bold">{user?.name}</p>
          <div className="rounded-lg bg-sunk p-3">
            <p className="mb-2 font-medium">{t('pass.level', { n: number(pass.level) })}</p>
            <Progress label={t('pass.progress')} value={player.earned} max={pass.next} />
          </div>
          <div className="rounded-lg bg-sunk p-3">
            <p className="mb-2 font-medium">
              {t('nav.vip')}: {tier ? t(`vip.${tier.id}`) : t('vip.member')}
            </p>
            <Progress label={t('vip.progress')} value={player.earned} max={vip.next} />
          </div>
          <div className="grid justify-items-start gap-2 rounded-lg bg-sunk p-3">
            <p>{t('board.coins')}</p>
            <strong className="text-2xl tabular-nums">{number(player.coins)}</strong>
            <Button size="s" to="/rewards">
              {t('account.toRewards')}
            </Button>
          </div>
          <Button variant="secondary" size="s" onClick={() => dispatch(clearAuth())}>
            {t('nav.logout')}
          </Button>
        </Card>
        <Card className="min-w-0 md:p-8">
          <Outlet />
        </Card>
      </div>
    </div>
  );
}
