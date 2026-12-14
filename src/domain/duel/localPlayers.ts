import type { Participants } from '@/domain/duel/participant';

export const LOCAL_PLAYERS: Participants = {
  host: { id: 'local-host', name: 'Игрок 1', initial: '1' },
  guest: { id: 'local-guest', name: 'Игрок 2', initial: '2' },
};
