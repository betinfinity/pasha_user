import { today, usePlayer } from '@/hooks/usePlayer';
import { winningNumbers, type Draw } from '../data/lottery';

const PREFIX = 'ticket:';

/** Always the same four digits for one player on one day. */
function ticketNumber(seed: string) {
  let hash = 7;
  for (const c of seed) hash = (hash * 31 + c.charCodeAt(0)) % 1_000_003;
  return String(hash % 10000).padStart(4, '0');
}

/** Tickets of the signed-in player. One is free each day until deposits can earn them. */
export function useTickets() {
  const { player, record, playerId, signedIn } = usePlayer();
  const tickets = player.claimed
    .filter((claim) => claim.startsWith(PREFIX))
    .map((claim) => ({
      date: claim.slice(PREFIX.length),
      number: ticketNumber(`${playerId}${claim}`),
    }));
  const active = tickets.filter((ticket) => ticket.date === today());
  return {
    signedIn,
    active,
    past: tickets.filter((ticket) => ticket.date !== today()).reverse(),
    /** How many of the player's tickets won in this draw. */
    matches: (draw: Draw) =>
      tickets.filter((k) => k.date === draw.date && winningNumbers(draw).includes(k.number)).length,
    takeFree: active.length
      ? undefined
      : () => record({ key: 'ticket', claim: `${PREFIX}${today()}` }),
  };
}
