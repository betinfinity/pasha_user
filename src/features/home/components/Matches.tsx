import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs } from '@/components/site';
import { matches, matchStatuses, type MatchStatus } from '../data/matches';
import { MatchRow } from './MatchRow';

/** Heading is an h1 when this is the whole page. */
export function Matches({ heading: Heading = 'h2' }: { heading?: 'h1' | 'h2' }) {
  const { t } = useTranslation('site');
  const [status, setStatus] = useState<MatchStatus>('live');
  return (
    <section id="matches" className="section wrap">
      <Heading className="mb-4">{t('matches.title')}</Heading>
      <Tabs
        label={t('matches.title')}
        value={status}
        onChange={setStatus}
        items={matchStatuses.map((s) => ({ value: s, label: t(`matches.${s}`) }))}
      />
      <ul className="match-list mt-4">
        {matches
          .filter((m) => m.status === status)
          .map((m) => (
            <MatchRow key={m.id} match={m} />
          ))}
      </ul>
    </section>
  );
}
