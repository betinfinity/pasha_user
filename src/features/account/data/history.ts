/**
 * Kinds of history and the columns of each one, in order. Column names are under "columns" in the
 * locale files. Only the deposit columns come from the reference site; check the rest with the API.
 */
export const historyColumns = {
  deposit: [
    'date',
    'depositMethod',
    'channel',
    'depositId',
    'depositAmount',
    'bonus',
    'status',
    'remarks',
  ],
  withdrawal: ['date', 'withdrawalMethod', 'withdrawalId', 'amount', 'status', 'remarks'],
  transfer: ['date', 'from', 'to', 'amount', 'status'],
  bonus: ['date', 'bonus', 'coins'],
  turnover: ['date', 'promotion', 'required', 'completed', 'status'],
  bet: ['date', 'game', 'betId', 'stake', 'result', 'status'],
  redeem: ['date', 'item', 'coins'],
  freeSpin: ['date', 'game', 'spins', 'winnings', 'status'],
} as const;

export type HistoryType = keyof typeof historyColumns;
export const historyTypes = Object.keys(historyColumns) as HistoryType[];
