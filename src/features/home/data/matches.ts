export const matchStatuses = ['live', 'upcoming', 'finished'] as const;
export type MatchStatus = (typeof matchStatuses)[number];
interface Side {
  team: string;
  runs?: number;
  wickets?: number;
  overs?: number;
}
export interface Match {
  id: number;
  status: MatchStatus;
  home: Side;
  away: Side;
  note: { key: string; team?: string; runs?: number; n?: number; hour?: number; minute?: number };
}

// Sample data with invented teams. Replace with your scores API.
export const matches: Match[] = [
  {
    id: 1,
    status: 'live',
    home: { team: 'herons', runs: 154, wickets: 7, overs: 20 },
    away: { team: 'foxes', runs: 98, wickets: 3, overs: 12.4 },
    note: { key: 'needs', team: 'foxes', runs: 57 },
  },
  {
    id: 2,
    status: 'live',
    home: { team: 'comets', runs: 61, wickets: 2, overs: 7.1 },
    away: { team: 'rangers' },
    note: { key: 'firstInnings' },
  },
  {
    id: 3,
    status: 'upcoming',
    home: { team: 'kites' },
    away: { team: 'comets' },
    note: { key: 'startsToday', hour: 19, minute: 30 },
  },
  {
    id: 4,
    status: 'upcoming',
    home: { team: 'rangers' },
    away: { team: 'stags' },
    note: { key: 'startsTomorrow', hour: 15, minute: 0 },
  },
  {
    id: 5,
    status: 'finished',
    home: { team: 'stags', runs: 181, wickets: 5, overs: 20 },
    away: { team: 'herons', runs: 169, wickets: 9, overs: 20 },
    note: { key: 'wonByRuns', team: 'stags', n: 12 },
  },
  {
    id: 6,
    status: 'finished',
    home: { team: 'foxes', runs: 143, wickets: 8, overs: 20 },
    away: { team: 'kites', runs: 139, wickets: 10, overs: 19.5 },
    note: { key: 'wonByRuns', team: 'foxes', n: 4 },
  },
];
