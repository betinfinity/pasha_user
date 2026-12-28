import { Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useMatchNote } from '../hooks/useMatchNote';
import { matches, type Match } from '../data/matches';

const crest: Record<string, string> = {
  kites: '#c62828',
  stags: '#2f8460',
  herons: '#1c6b8c',
  foxes: '#c96a00',
  comets: '#6a3fb5',
  rangers: '#0066d1',
};

/** Match cards that scroll sideways. */
export function MatchStrip() {
  const { t } = useTranslation('site');
  return (
    <section aria-label={t('matches.title')}>
      <ul className="flex snap-x gap-4 overflow-x-auto px-px pb-3 pt-1">
        {matches.map((match) => (
          <li key={match.id} className="w-64 shrink-0 snap-start">
            <MatchCard match={match} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function MatchCard({ match }: { match: Match }) {
  const { t } = useTranslation('site');
  const note = useMatchNote(match.note);
  return (
    <Link
      to="/matches"
      className="block h-full overflow-hidden rounded-panel bg-surface text-ink no-underline shadow ring-1 ring-line hover:ring-2 hover:ring-brand"
    >
      <span className="flex items-center gap-2 bg-brand px-2 py-1.5 text-xs font-bold text-on-brand">
        <span className="rounded bg-black px-1.5 py-0.5 text-white">
          {t(`matches.${match.status}`)}
        </span>
        {t('matches.sample')}
      </span>
      <span className="block truncate px-3 pt-2 text-sm text-ink-soft">{note}</span>
      <span className="grid gap-2 p-3 text-sm font-medium">
        {[match.home, match.away].map(({ team }) => (
          <span key={team} className="flex items-center gap-3">
            <Shield
              className="size-6 shrink-0"
              fill={crest[team]}
              stroke="rgb(var(--brand))"
              aria-hidden="true"
            />
            {t(`teams.${team}`)}
          </span>
        ))}
      </span>
    </Link>
  );
}
