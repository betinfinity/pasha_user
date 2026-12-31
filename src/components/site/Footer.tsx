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
import { ambassadors, paymentMethods, socials, sponsorships } from '@/constants/footer';
import { IMAGES } from '@/constants/images';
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

/** `showLinks` adds the help and page links. Login and register leave them out. */
export function Footer({ showLinks = true }: { showLinks?: boolean }) {
  const { t } = useTranslation('site');
  return (
    <footer className="mt-auto bg-board text-board-ink">
      <div className="wrap pt-8">
        <People id="ambassadors" title={t('footer.ambassadors')} items={ambassadors} />
        <People id="sponsorships" title={t('footer.sponsorships')} items={sponsorships} />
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
        <div className={`${row} grid items-start gap-6 md:grid-cols-2`}>
          <div>
            <h2 className={heading}>{t('footer.payment')}</h2>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {paymentMethods.map(({ name, image }) => (
                <li key={name}>
                  <img
                    src={image}
                    alt={name}
                    className="h-6 w-auto opacity-60 brightness-0 invert transition hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{t('info.responsible.title')}</h2>
            <div className="flex flex-wrap items-center gap-3">
              <img src={IMAGES.footer.adult} alt="18+" className="size-12" />
              <img src={IMAGES.footer.gamcare} alt="GamCare" className="size-12" />
              <Link to="/info/responsible" className={`${link} text-sm`}>
                {t('footer.adult')}
              </Link>
            </div>
          </div>
        </div>
        <div className={`${row} grid items-start gap-6 md:grid-cols-2`}>
          <div className="grid justify-items-start gap-2">
            <img src={IMAGES.footer.official} alt="Babu88 Official" className="h-auto w-44" />
            <p className="text-sm font-medium text-brand">{t('footer.tagline')}</p>
            <p className="text-sm">
              {t('footer.rights', { year: String(new Date().getFullYear()) })}
            </p>
          </div>
          <div>
            <h2 className={heading}>{t('footer.follow')}</h2>
            <ul className="flex flex-wrap gap-3">
              {socials.map(({ name, image, url }) => {
                const icon = (
                  <img
                    src={image}
                    alt={name}
                    className="size-12 grayscale transition hover:grayscale-0"
                  />
                );
                return (
                  <li key={name}>
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {icon}
                      </a>
                    ) : (
                      icon
                    )}
                  </li>
                );
              })}
            </ul>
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

interface PeopleProps {
  id: string;
  title: string;
  items: { name: string; years: string; image: string }[];
}

/** Row of names with a small picture and the years. */
function People({ id, title, items }: PeopleProps) {
  return (
    <section className={row} aria-labelledby={`footer-${id}`}>
      <h2 id={`footer-${id}`} className={heading}>
        {title}
      </h2>
      <ul className={grid} lang="en">
        {items.map(({ name, years, image }) => (
          <li key={name} className="flex items-center gap-2">
            <img src={image} alt="" loading="lazy" className="size-10 shrink-0 object-contain" />
            <span className="leading-tight">
              {name}
              <span className="block text-xs">{years}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
