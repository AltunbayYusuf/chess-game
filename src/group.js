// De stand in een groep vrienden, uit de partijen die ze tegen elkaar speelden. Kent Firebase niet.
import { Game } from './game.js';
import { roomMoves } from './room.js';

const START = 1000;
const WEIGHT = 32; // hoeveel punten één partij hooguit verschuift

// Een afgelopen partij in het kort, of null als hij nog loopt of meteen stopte.
export function roomResult(data) {
  if (!data?.w || !data.b) return null;
  const moves = roomMoves(data).map(({ id }) => id);
  if (moves.length < 2) return null;
  const { over, reason, winner } = new Game(moves, data.ending ?? null, data.fen).status;
  return over ? { w: data.w, b: data.b, reason, winner: winner ?? null } : null;
}

// results: { w, b, winner, at }. Geeft per lid de rating en per paar de onderlinge uitslagen.
// Ook partijen tegen wie intussen weg is tellen mee, zodat ratings dan niet verspringen.
export function groupTable(members, results) {
  const ratings = new Map();
  const rows = new Map(Object.entries(members).map(([id, name]) => [id, { id, name, rating: START, played: 0, win: 0, draw: 0, loss: 0 }]));
  const duels = {}; // duels[a][b]: hoe a het deed tegen b
  const add = (from, to, result) => {
    duels[from] ??= {};
    duels[from][to] ??= { win: 0, draw: 0, loss: 0 };
    duels[from][to][result]++;
    const row = rows.get(from);
    if (!row) return;
    row.played++;
    row[result]++;
  };
  for (const { w, b, winner } of [...results].sort((x, y) => x.at - y.at)) {
    const [white, black] = [ratings.get(w) ?? START, ratings.get(b) ?? START];
    const expected = 1 / (1 + 10 ** ((black - white) / 400));
    const change = Math.round(WEIGHT * ((winner === 'w' ? 1 : winner ? 0 : 0.5) - expected));
    ratings.set(w, white + change);
    ratings.set(b, black - change);
    add(w, b, winner === 'w' ? 'win' : winner ? 'loss' : 'draw');
    add(b, w, winner === 'b' ? 'win' : winner ? 'loss' : 'draw');
  }
  for (const row of rows.values()) row.rating = ratings.get(row.id) ?? START;
  // Wie nog niet speelde, staat onderaan en niet halverwege op 1000.
  return { rows: [...rows.values()].sort((x, y) => Boolean(y.played) - Boolean(x.played) || y.rating - x.rating || x.name.localeCompare(y.name)), duels };
}
