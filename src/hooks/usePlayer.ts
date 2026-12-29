import { useCallback } from 'react';
import { newPlayer, playerSlice, type PlayerEvent } from '@/store/playerSlice';
import { useAppDispatch, useAppSelector, useCurrentUser } from './redux';

/** Coins, claims and history of the signed-in player. `record` does nothing for visitors. */
export function usePlayer() {
  const user = useCurrentUser();
  // Email first, so accounts that already have coins under it keep them
  const playerId = user?.email ?? user?.username;
  const dispatch = useAppDispatch();
  const player = useAppSelector((state) => (playerId && state.player[playerId]) || newPlayer);
  const record = useCallback(
    (event: PlayerEvent) => {
      if (playerId) dispatch(playerSlice.actions.record({ ...event, playerId }));
    },
    [dispatch, playerId]
  );
  return { player, record, playerId, signedIn: Boolean(playerId) };
}

/** Local date such as 2026-12-27, for things allowed once a day. */
export const today = () => new Date().toLocaleDateString('en-CA');
