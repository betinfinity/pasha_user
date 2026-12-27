import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import type { Match } from '../data/matches';
import './MatchRow.css';

export function MatchRow({ match }: { match: Match }) {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  const { key, team, runs, n, hour, minute } = match.note;
  const time =
    hour === undefined
      ? undefined
      : new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-IN`, {
          hour: 'numeric',
          minute: '2-digit',
        }).format(new Date(2026, 0, 1, hour, minute));
  const note = t(`matches.${key}`, {
    team: team && t(`teams.${team}`),
    runs: runs === undefined ? undefined : number(runs),
    n: n === undefined ? undefined : number(n),
    time,
  });
  return (
    <li className="match">
      {[match.home, match.away].map((side) => (
        <div className="match-side" key={side.team}>
          <span className="match-team">{t(`teams.${side.team}`)}</span>
          {side.runs !== undefined ? (
            <span className="match-score">
              <strong>
                {number(side.runs)}/{number(side.wickets ?? 0)}
              </strong>{' '}
              <span>{t('matches.overs', { overs: number(side.overs ?? 0) })}</span>
            </span>
          ) : (
            match.status === 'live' && (
              <span className="match-score">
                <span>{t('matches.yetToBat')}</span>
              </span>
            )
          )}
        </div>
      ))}
      <p className="match-note">{note}</p>
    </li>
  );
}
