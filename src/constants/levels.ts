/** `earned` is the total coins a player has ever earned. `bonus` can be claimed once per level. */
export const vipTiers = [
  { id: 'bronze', earned: 250, bonus: 25 },
  { id: 'silver', earned: 750, bonus: 50 },
  { id: 'gold', earned: 1500, bonus: 100 },
  { id: 'emerald', earned: 3000, bonus: 150 },
  { id: 'sapphire', earned: 6000, bonus: 250 },
  { id: 'platinum', earned: 12000, bonus: 400 },
  { id: 'diamond', earned: 25000, bonus: 800 },
] as const;

export const passLevels = [
  { earned: 100, bonus: 10 },
  { earned: 200, bonus: 10 },
  { earned: 350, bonus: 15 },
  { earned: 500, bonus: 20 },
  { earned: 750, bonus: 25 },
  { earned: 1000, bonus: 30 },
  { earned: 1500, bonus: 40 },
  { earned: 2000, bonus: 50 },
  { earned: 3000, bonus: 75 },
  { earned: 5000, bonus: 100 },
];

/** Number of levels reached, and the coins needed for the next one (or the last one). */
export function getProgress(levels: readonly { earned: number }[], earned: number) {
  const level = levels.filter((l) => earned >= l.earned).length;
  return { level, next: (levels[level] ?? levels[levels.length - 1])?.earned ?? 0 };
}
