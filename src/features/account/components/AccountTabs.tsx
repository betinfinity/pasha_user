import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { Card } from '@/components/site';
import { useInbox } from '@/hooks/useInbox';
import { useNumber } from '@/hooks/useNumber';

const links = [
  { label: 'account.deposit', to: '/account/deposit' },
  { label: 'account.withdrawal', to: '/account/withdrawal' },
  { label: 'account.voucher', to: '/account/voucher' },
  { label: 'account.history', to: '/account/history' },
  { label: 'account.profile', to: '/account/profile' },
  { label: 'account.bank', to: '/account/bank' },
  { label: 'account.password', to: '/account/password' },
  { label: 'account.inbox', to: '/account/inbox' },
  { label: 'nav.referral', to: '/referral' },
  { label: 'nav.vip', to: '/vip' },
  { label: 'account.wheel', to: '/wheel' },
  { label: 'nav.rewards', to: '/rewards' },
];

/** Links between the account pages. One sideways-scrolling row on phones. */
export function AccountTabs() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { unread } = useInbox();
  const { pathname } = useLocation();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current=page]');
    // Bring the current tab into view on phones
    if (nav && current)
      nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);
  return (
    <Card className="min-w-0 p-2 md:p-4">
      <nav
        ref={ref}
        aria-label={t('nav.account')}
        className="relative flex gap-1 overflow-x-auto md:flex-wrap md:gap-x-3 md:gap-y-2 2xl:gap-x-7"
      >
        {links.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            className="flex min-h-10 shrink-0 items-center rounded-full px-4 text-ink no-underline hover:bg-sunk aria-[current=page]:bg-brand aria-[current=page]:font-bold aria-[current=page]:text-on-brand 2xl:px-6 2xl:text-lg"
          >
            {t(label)}
            {to === '/account/inbox' && unread > 0 && ` (${number(unread)})`}
          </NavLink>
        ))}
      </nav>
    </Card>
  );
}
