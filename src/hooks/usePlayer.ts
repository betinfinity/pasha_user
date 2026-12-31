import { useCallback } from 'react';
import { newPlayer, playerSlice, type PlayerEvent } from '@/store/playerSlice';
import { useAppDispatch, useAppSelector, useCurrentUser } from './redux';

/** Coins, claims and history of the signed-in player. `record` does nothing for visitors. */
export function usePlayer() {
  const user = useCurrentUser();
  // New accounts have no email, so their username names their record
  const email = user?.email || user?.username;
  const dispatch = useAppDispatch();
  const player = useAppSelector((state) => (email && state.player[email]) || newPlayer);
  const record = useCallback(
    (event: PlayerEvent) => {
      if (email) dispatch(playerSlice.actions.record({ ...event, email }));
    },
    [dispatch, email]
  );
  return { player, record, email, signedIn: Boolean(email) };
}

/** Local date such as 2026-12-27, for things allowed once a day. */
export const today = () => new Date().toLocaleDateString('en-CA');
