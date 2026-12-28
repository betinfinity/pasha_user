import { useTranslation } from 'react-i18next';
import { useNumber } from '@/hooks/useNumber';
import type { Match } from '../data/matches';

/** The line that says how a match stands, or when it starts. */
export function useMatchNote({ key, team, runs, n, hour, minute }: Match['note']) {
  const { t, i18n } = useTranslation('site');
  const number = useNumber();
  const time =
    hour === undefined
      ? undefined
      : new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-IN`, {
          hour: 'numeric',
          minute: '2-digit',
        }).format(new Date(2026, 0, 1, hour, minute));
  return t(`matches.${key}`, {
    team: team && t(`teams.${team}`),
    runs: runs === undefined ? undefined : number(runs),
    n: n === undefined ? undefined : number(n),
    time,
  });
}
