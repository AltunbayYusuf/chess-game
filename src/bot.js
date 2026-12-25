// De bot: zoekt vooruit met alpha-beta en waardeert stellingen op materiaal en plaats.
import { applyMove, colorOf, inCheck, insufficientMaterial, legalMoves, moveId, positionKey, pseudoMoves } from './engine.js';

// depth: hoeveel zetten vooruit. noise: hoeveel de bot zich mag vergissen (100 = één pion).
// calm: rekent slagenreeksen eerst uit. time: maximale denktijd in milliseconden.
export const LEVELS = {
  easy: { name: 'Makkelijk', depth: 1, noise: 150, calm: false, time: 1000 },
  medium: { name: 'Gemiddeld', depth: 2, noise: 40, calm: true, time: 1000 },
  hard: { name: 'Moeilijk', depth: 8, noise: 0, calm: true, time: 1200 },
};

const VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const MATE = 100_000;

// Bonus per veld, gezien vanuit wit (eerste rij = achtste rij van het bord).
const TABLES = {
  p: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  n: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  b: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  r: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  k: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
};
// In het eindspel hoort de koning juist in het midden.
const KING_END = Array.from({ length: 64 }, (_, sq) =>
  30 - 10 * (Math.abs((sq >> 3) - 3.5) + Math.abs((sq & 7) - 3.5)));

// Waardering vanuit wie aan zet is.
export function evaluate(pos) {
  let score = 0;
  let pieces = 0;
  const kings = {};
  for (let sq = 0; sq < 64; sq++) {
    const piece = pos.board[sq];
    if (!piece) continue;
    const type = piece.toLowerCase();
    const white = piece !== type;
    const place = white ? sq : sq ^ 56;
    if (type === 'k') { kings[white ? 'w' : 'b'] = place; continue; }
    if (type !== 'p') pieces += VALUES[type];
    score += (white ? 1 : -1) * (VALUES[type] + TABLES[type][place]);
  }
  const table = pieces <= 2600 ? KING_END : TABLES.k;
  score += table[kings.w] - table[kings.b];
  return pos.turn === 'w' ? score : -score;
}

// Eerst de beloftevolle zetten: duur stuk slaan met een goedkoop stuk, en promoties.
function promise(pos, move) {
  const target = move.enPassant ? 'p' : pos.board[move.to]?.toLowerCase();
  return (target ? 10 * VALUES[target] - VALUES[pos.board[move.from].toLowerCase()] + 1000 : 0)
    + (move.promotion ? VALUES[move.promotion] * 10 : 0);
}
const ordered = (pos, moves) => moves
  .map((move) => [promise(pos, move), move])
  .sort((a, b) => b[0] - a[0])
  .map(([, move]) => move);

class OutOfTime extends Error {}

function createSearch(deadline, calm) {
  let nodes = 0;
  const tick = () => {
    if ((++nodes & 255) === 0 && Date.now() > deadline) throw new OutOfTime();
  };

  // Rekent alleen slagen en promoties door, zodat de bot niet midden in een ruil stopt.
  function settle(pos, alpha, beta) {
    tick();
    const still = evaluate(pos);
    if (!calm || still >= beta) return still;
    let best = still;
    const loud = pseudoMoves(pos).filter((m) => pos.board[m.to] || m.enPassant || m.promotion === 'q');
    for (const move of ordered(pos, loud)) {
      const next = applyMove(pos, move);
      if (inCheck(next, pos.turn)) continue;
      best = Math.max(best, -settle(next, -beta, -Math.max(alpha, best)));
      if (best >= beta) break;
    }
    return best;
  }

  function search(pos, depth, alpha, beta, ply) {
    tick();
    if (pos.halfmoves >= 100 || insufficientMaterial(pos.board)) return 0;
    // Bij schaak een zet verder kijken, anders ziet de bot mat aan het einde niet.
    if (depth === 0 && calm && ply < 12 && inCheck(pos)) depth = 1;
    if (depth === 0) return settle(pos, alpha, beta);
    let best = -Infinity;
    for (const move of ordered(pos, pseudoMoves(pos))) {
      const next = applyMove(pos, move);
      if (inCheck(next, pos.turn)) continue;
      best = Math.max(best, -search(next, depth - 1, -beta, -Math.max(alpha, best), ply + 1));
      if (best >= beta) break;
    }
    if (best > -Infinity) return best;
    return inCheck(pos) ? ply - MATE : 0; // mat, liefst zo snel mogelijk, of pat
  }
  return search;
}

const shuffle = (list, random) => list
  .map((item) => [random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);

// Kiest een zet, zoals 'e2e4'. positions: alle posities van de partij, de huidige als laatste.
export function chooseMove(positions, levelName, { time = Infinity, random = Math.random } = {}) {
  const level = LEVELS[levelName];
  const pos = positions.at(-1);
  const seen = positions.map(positionKey);
  const deadline = Date.now() + Math.min(level.time, time);
  const search = createSearch(deadline, level.calm);
  // Wat variatie in de opening, zodat niet elke partij gelijk begint.
  const opening = positions.length <= 6;
  const noise = level.noise || (opening ? 20 : 0);
  const maxDepth = opening ? Math.min(level.depth, 3) : level.depth;

  let moves = ordered(pos, shuffle(legalMoves(pos), random)).map((move) => {
    const next = applyMove(pos, move);
    const key = positionKey(next);
    return { move, next, repeats: seen.filter((k) => k === key).length >= 2 };
  });
  if (!moves.length) return null;

  for (let depth = 1; depth <= maxDepth; depth++) {
    try {
      let alpha = -Infinity;
      const scored = moves.map((entry) => {
        // Met ruis is van elke zet de echte score nodig; anders mag alpha-beta afkappen.
        let score = entry.repeats ? 0 : -search(entry.next, depth - 1, -Infinity, noise ? Infinity : -alpha, 1);
        if (noise && Math.abs(score) < MATE / 2) score += (random() * 2 - 1) * noise;
        alpha = Math.max(alpha, score);
        return { ...entry, score };
      });
      moves = scored.sort((a, b) => b.score - a.score);
      if (moves[0].score > MATE / 2) break; // gedwongen mat gevonden
    } catch (error) {
      if (!(error instanceof OutOfTime)) throw error;
      break; // houd het resultaat van de vorige diepte
    }
  }
  return moveId(moves[0].move);
}
