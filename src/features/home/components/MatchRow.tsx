import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import type { Match } from '../data/matches';
import { useMatchNote } from '../hooks/useMatchNote';
import './MatchRow.css';

export function MatchRow({ match }: { match: Match }) {
  const { t } = useTranslation('site');
  const number = useNumber();
  const note = useMatchNote(match.note);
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
      <p className="match-note">
        {match.status === 'live' && <Badge tone="live">{t('matches.live')}</Badge>} {note}
      </p>
    </li>
  );
}
