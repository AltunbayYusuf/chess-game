// Een toernooi waarin iedereen één keer tegen iedereen speelt. Kent Firebase niet.
import { Game } from './game.js';
import { roomMoves } from './room.js';

export const MAX_PLAYERS = 8;
export const pairKey = (a, b) => [a, b].sort().join('_');

// Verdeelt de partijen in rondes: de eerste speler blijft zitten, de rest schuift een plaats op.
export function schedule(ids) {
  const seats = [...ids].sort();
  if (seats.length % 2) seats.push(null); // wie tegen niemand moet, heeft die ronde vrij
  const rounds = [];
  for (let round = 0; round < seats.length - 1; round++) {
    const games = [];
    for (let i = 0; i < seats.length / 2; i++) {
      const [a, b] = [seats[i], seats[seats.length - 1 - i]];
      if (!a || !b) continue;
      const swap = i ? i % 2 : round % 2; // zo speelt iedereen ongeveer even vaak met wit
      games.push({ key: pairKey(a, b), w: swap ? b : a, b: swap ? a : b });
    }
    rounds.push(games);
    seats.splice(1, 0, seats.pop());
  }
  return rounds;
}

// Hoe een partij ervoor staat, uit de gegevens van de partij zelf: niemand kan dus een uitslag verzinnen.
export function pairState(pair, data) {
  if (!data || (data.w && data.w !== pair.w) || (data.b && data.b !== pair.b)) return { stage: 'open' };
  if (!data.w || !data.b) return { stage: 'waiting', by: data.w ?? data.b };
  const { over, winner } = new Game(roomMoves(data).map(({ id }) => id), data.ending ?? null, data.fen).status;
  return over ? { stage: 'over', winner: winner ?? null } : { stage: 'playing' };
}

// states: per partij het antwoord van pairState. Winst is 1 punt, remise een half.
export function standings(players, rounds, states) {
  const rows = new Map(Object.entries(players).map(([id, name]) => [id, { id, name, points: 0, wins: 0, played: 0 }]));
  for (const pair of rounds.flat()) {
    const state = states[pair.key];
    if (state?.stage !== 'over') continue;
    for (const side of ['w', 'b']) {
      const row = rows.get(pair[side]);
      row.played++;
      if (state.winner === side) row.wins++;
      row.points += state.winner === side ? 1 : state.winner ? 0 : 0.5;
    }
  }
  return [...rows.values()].sort((a, b) => b.points - a.points || b.wins - a.wins || a.name.localeCompare(b.name));
}
