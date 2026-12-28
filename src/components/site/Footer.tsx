import {
  BadgePercent,
  Cherry,
  CircleDot,
  Coins,
  Crown,
  Dice6,
  Dices,
  Fish,
  Gift,
  Megaphone,
  Rocket,
  Spade,
  Ticket,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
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

export function Footer() {
  const { t } = useTranslation('site');
  return (
    <footer className="mt-auto bg-board text-board-ink">
      <div className="wrap pt-8">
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
                      <Icon className="size-7 shrink-0 text-brand" strokeWidth={1.5} aria-hidden />
                    )}
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={`${row} grid items-start gap-6 md:grid-cols-2`}>
          <div className="grid justify-items-start gap-2">
            <Logo onDark />
            <p className="text-sm">
              {t('footer.rights', { year: String(new Date().getFullYear()) })}
            </p>
          </div>
          <div>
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
          </div>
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
