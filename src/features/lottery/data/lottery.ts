/** SAMPLE prizes, results and names, until the lottery API exists (T-15). */
export const prizes = [
  { id: 'first', amount: 10000 },
  { id: 'second', amount: 4000 },
  { id: 'third', amount: 1500 },
  { id: 'special', amount: 750 },
  { id: 'consolation', amount: 150 },
] as const;

export const earning = { deposit: 1200, tickets: 2, done: 0 };
export const winnings = { ready: 0, lifetime: 0 };

/** Placeholder names for the moving strip. Must show real players or be removed before launch. */
export const tickerNames = ['sup***', 'tan***', 'rak***', 'mim***', 'joy***', 'nab***'];

export interface Draw {
  no: number;
  /** YYYY-MM-DD */
  date: string;
  first: string;
  second: string;
  third: string;
  special: string[];
  consolation: string[];
}

const list = (numbers: string) => numbers.split(' ');
/** Newest first. */
export const draws: [Draw, ...Draw[]] = [
  {
    no: 261,
    date: '2026-12-31',
    first: '8453',
    second: '5466',
    third: '4029',
    special: list('0715 2093 2356 3132 3399 3555 7530 7939 8469 9217'),
    consolation: list('0008 0585 3215 3434 3753 3922 5321 6387 7242 8294'),
  },
  {
    no: 260,
    date: '2026-12-30',
    first: '1229',
    second: '4943',
    third: '5309',
    special: list('0908 1289 1504 4219 5660 5671 5742 7856 9461 9621'),
    consolation: list('0426 2943 3044 3045 3654 5001 5322 8698 8708 9736'),
  },
  {
    no: 259,
    date: '2026-12-29',
    first: '6071',
    second: '2384',
    third: '9150',
    special: list('0337 1462 2718 3906 4583 5029 6614 7245 8390 9071'),
    consolation: list('0194 1853 2460 3527 4418 5936 6702 7389 8155 9640'),
  },
];

/** Every winning number of a draw. */
export const winningNumbers = (d: Draw) => [
  d.first,
  d.second,
  d.third,
  ...d.special,
  ...d.consolation,
];
