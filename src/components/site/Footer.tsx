import {
  BadgePercent,
  Cherry,
  CircleDot,
  Coins,
  Crown,
  Dice6,
  Dices,
  Facebook,
  Fish,
  Gift,
  Megaphone,
  Rocket,
  Send,
  Spade,
  Ticket,
  Trophy,
  Users,
  Youtube,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AMBASSADORS, PAYMENT_METHODS, SOCIAL_LINKS, SPONSORSHIPS } from '@/constants/site';
import { cn } from '@/utils';
import { Logo } from './Logo';
import { infoLinks, navLinks } from './navLinks';

const icons: Record<string, LucideIcon> = {
  games: Dices,
  slots: Cherry,
  live: Spade,
  crash: Rocket,
  cricket: CircleDot,
  table: Dice6,
  fast: Zap,
  fishing: Fish,
  matches: Trophy,
  promotions: BadgePercent,
  pass: Coins,
  referral: Users,
  vip: Crown,
  affiliate: Megaphone,
  rewards: Gift,
  lottery: Ticket,
};
const link = 'text-board-ink no-underline hover:text-brand hover:underline';
const heading = 'mb-4 text-sm text-brand md:text-sm';
const row = 'border-t border-dotted border-board-soft py-6';
const grid = 'grid grid-cols-2 gap-x-4 gap-y-4 text-sm font-medium md:grid-cols-3 xl:grid-cols-6';

const socials = [
  { name: 'Facebook', url: SOCIAL_LINKS.facebook, Icon: Facebook, colour: 'bg-[#1877f2]' },
  { name: 'YouTube', url: SOCIAL_LINKS.youtube, Icon: Youtube, colour: 'bg-[#c4302b]' },
  { name: 'Telegram', url: SOCIAL_LINKS.telegram, Icon: Send, colour: 'bg-[#1c86bd]' },
];
const initials = (name: string) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('');

function Partners({ title, list }: { title: string; list: typeof SPONSORSHIPS }) {
  return (
    <section className={row}>
      <h2 className={heading}>{title}</h2>
      <ul className={grid}>
        {list.map(({ name, season, logo }) => (
          <li key={name} className="flex items-center gap-2">
            {logo ? (
              <img src={logo} alt="" className="size-10 shrink-0 object-contain" />
            ) : (
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full border border-board-soft text-xs text-board-soft"
                aria-hidden="true"
              >
                {initials(name)}
              </span>
            )}
            <span className="leading-tight">
              {name}
              <span className="block text-xs">{season}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** `showLinks` adds the help and page links. Login and register leave them out. */
export function Footer({ showLinks = true }: { showLinks?: boolean }) {
  const { t } = useTranslation('site');
  return (
    <footer className="mt-auto bg-board text-board-ink">
      <div className="wrap pt-8">
        {showLinks && (
          <>
            <nav className={row} aria-labelledby="footer-help">
              <h2 id="footer-help" className={heading}>
                {t('footer.help')}
              </h2>
              <ul className={grid}>
                {infoLinks.map((topic) => (
                  <li key={topic}>
                    <Link to={`/info/${topic}`} className={link}>
                      {t(`info.${topic}.title`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className={row} aria-labelledby="footer-explore">
              <h2 id="footer-explore" className={heading}>
                {t('footer.explore')}
              </h2>
              <ul className={grid}>
                {navLinks.slice(1).map(({ key, to }) => {
                  const Icon = icons[key];
                  return (
                    <li key={key}>
                      <Link to={to} className={`${link} flex items-center gap-2.5`}>
                        {Icon && (
                          <Icon
                            className="size-7 shrink-0 text-brand"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                        )}
                        {t(`nav.${key}`)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </>
        )}
        <Partners title={t('footer.ambassadors')} list={AMBASSADORS} />
        <Partners title={t('footer.sponsorships')} list={SPONSORSHIPS} />
        <div className={`${row} grid items-start gap-6 md:grid-cols-2`}>
          <section>
            <h2 className={heading}>{t('footer.payment')}</h2>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 font-bold text-board-soft">
              {PAYMENT_METHODS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={heading}>{t('info.responsible.title')}</h2>
            <Link to="/info/responsible" className={`${link} flex items-center gap-3 text-sm`}>
              <span
                className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-board-soft font-bold"
                aria-hidden="true"
              >
                18+
              </span>
              {t('footer.adult')}
            </Link>
          </section>
        </div>
        <div className={`${row} grid items-start gap-6 md:grid-cols-2`}>
          <div className="grid justify-items-start gap-1 text-sm font-medium">
            <div className="grid">
              <Logo onDark />
              <span className="justify-self-end text-lg font-bold italic leading-tight">
                {t('footer.official')}
              </span>
            </div>
            <p className="text-brand">{t('footer.tagline')}</p>
            <p>{t('footer.rights', { year: String(new Date().getFullYear()) })}</p>
          </div>
          <section>
            <h2 className={heading}>{t('footer.follow')}</h2>
            <ul className="flex gap-3">
              {socials.map(({ name, url, Icon, colour }) => {
                const circle = 'grid size-12 place-items-center rounded-full text-board-ink';
                return (
                  <li key={name}>
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(circle, colour)}
                        aria-label={name}
                      >
                        <Icon className="size-6" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className={cn(circle, 'bg-board-soft/40')} role="img" aria-label={name}>
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
      <div className="bg-black py-6 text-sm">
        <div className="wrap grid justify-items-start gap-2 pr-16 md:pr-0">
          <h2 className="text-sm text-brand md:text-sm">{t('info.about.title')}</h2>
          <p>{t('footer.about')}</p>
          <Link to="/info/about" className="text-[#78b8ff]">
            {t('footer.readMore')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
