import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/**
 * Coins and claims, kept in this browser until there is a backend.
 * Anyone can edit localStorage, so the server must own these numbers before coins matter.
 */
const STORAGE_KEY = 'player';

export interface PlayerData {
  coins: number;
  earned: number;
  /** Things that can happen only once, such as "wheel:2026-12-27" or "reward:nightBall". */
  claimed: string[];
  /** `key` is a text key under "history" in src/locales/site. */
  history: { key: string; amount: number; at: string | null }[];
}
export interface PlayerEvent {
  key: string;
  amount?: number;
  claim?: string;
}

export const newPlayer: PlayerData = {
  coins: 100,
  earned: 100,
  claimed: [],
  history: [{ key: 'welcome', amount: 100, at: null }],
};

export const canRecord = (player: PlayerData, { amount = 0, claim }: PlayerEvent) =>
  player.coins + amount >= 0 && !(claim && player.claimed.includes(claim));

type PlayerState = Record<string, PlayerData>; // by email, or username for accounts without one

function load(): PlayerState {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
  } catch {
    return {};
  }
}
export const savePlayers = (state: PlayerState) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

export const playerSlice = createSlice({
  name: 'player',
  initialState: load,
  reducers: {
    record: {
      prepare: (event: PlayerEvent & { playerId: string }) => ({
        payload: { ...event, at: new Date().toISOString() },
      }),
      reducer: (state, action: PayloadAction<PlayerEvent & { playerId: string; at: string }>) => {
        const { playerId, key, amount = 0, claim, at } = action.payload;
        const player = state[playerId] ?? newPlayer;
        if (!canRecord(player, action.payload)) return;
        state[playerId] = {
          coins: player.coins + amount,
          earned: player.earned + Math.max(amount, 0),
          claimed: claim ? [...player.claimed, claim] : player.claimed,
          history: amount ? [{ key, amount, at }, ...player.history].slice(0, 100) : player.history,
        };
      },
    },
  },
});
