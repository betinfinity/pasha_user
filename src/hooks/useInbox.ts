import { useCallback } from 'react';
import { messages } from '@/constants/messages';
import { usePlayer } from './usePlayer';

/** Messages of the signed-in player. Read and deleted ones are remembered in this browser. */
export function useInbox() {
  const { player, record } = usePlayer();
  const list = messages
    .filter(({ id }) => !player.claimed.includes(`deleted:${id}`))
    .map((message) => ({ ...message, read: player.claimed.includes(`read:${message.id}`) }));
  const markRead = useCallback(
    (id: string) => record({ key: 'read', claim: `read:${id}` }),
    [record]
  );
  const remove = useCallback(
    (id: string) => record({ key: 'deleted', claim: `deleted:${id}` }),
    [record]
  );
  return { messages: list, unread: list.filter((m) => !m.read).length, markRead, remove };
}
