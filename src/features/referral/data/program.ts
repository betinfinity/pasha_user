/** SAMPLE terms and results of the referral programme, until the API exists (T-15). */
export const program = {
  bonus: 500,
  /** Highest share of a friend's deposit, in percent: the three tiers together. */
  topRate: 2,
  tiers: [
    { rate: 1, total: 0 },
    { rate: 0.7, total: 0 },
    { rate: 0.3, total: 0 },
  ],
  mine: {
    bonus: 0,
    deposit: { done: 0, needed: 0 },
    turnover: { done: 0, needed: 0 },
    invited: 0,
    completed: 0,
  },
};

/** Report tabs and their columns. Names are under "columns" in the locale files. */
export const reports = {
  report: ['memberId', 'memberCode', 'registered', 'firstDeposit', 'lastDeposit', 'level'],
  redeem: ['date', 'memberCode', 'commission', 'status'],
  downline: ['friends', 'linked', 'totalDeposit', 'turnover', 'bonus', 'status'],
} as const;
export type ReportType = keyof typeof reports;
export const sortable: string[] = ['registered', 'level', 'date'];
