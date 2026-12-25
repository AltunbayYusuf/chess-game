// De bot: zoekt vooruit met alpha-beta en waardeert stellingen op materiaal en plaats.
import { applyMove, colorOf, gameStatus, deadPosition, inCheck, legalMoves, moveId, positionKey, pseudoMoves, threeChecks } from './engine.js';
import { Game } from './game.js';

// depth: hoeveel zetten vooruit. noise: hoeveel de bot zich mag vergissen (100 = één pion).
// wild: kans op een willekeurige zet. calm: rekent slagenreeksen eerst uit.
// time: maximale denktijd in milliseconden.
export const LEVELS = {
  1: { name: 'Net begonnen', depth: 1, noise: 300, wild: 0.4, calm: false, time: 1000 },
  2: { name: 'Beginner', depth: 1, noise: 220, wild: 0.15, calm: false, time: 1000 },
  3: { name: 'Makkelijk', depth: 1, noise: 150, calm: false, time: 1000 },
  4: { name: 'Hobbyspeler', depth: 1, noise: 190, wild: 0.12, calm: true, time: 1000 },
  5: { name: 'Oplettend', depth: 2, noise: 110, calm: true, time: 1000 },
  6: { name: 'Gemiddeld', depth: 2, noise: 40, calm: true, time: 1000 },
  7: { name: 'Clubspeler', depth: 3, noise: 50, calm: true, time: 1200 },
  8: { name: 'Sterk', depth: 3, noise: 0, calm: true, time: 1200 },
  9: { name: 'Heel sterk', depth: 4, noise: 0, calm: true, time: 500 },
  10: { name: 'Meester', depth: 8, noise: 0, calm: true, time: 2000 },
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

// Karakters: hoe de bot speelt, los van hoe goed hij is.
// hunt: stukken dicht bij de vijandelijke koning. shelter: pionnen voor de eigen koning.
// trade: hoe graag hij stukken ruilt.
export const CHARACTERS = {
  sam: { name: 'Sam', style: 'Speelt gewoon goed', piece: 'P', hunt: 0, shelter: 0, trade: 0 },
  vera: { name: 'Vera', style: 'Valt je koning aan', piece: 'N', hunt: 7, shelter: 0, trade: -6 },
  bas: { name: 'Bas', style: 'Speelt voorzichtig', piece: 'R', hunt: 0, shelter: 14, trade: 0 },
  rik: { name: 'Rik', style: 'Ruilt alles af', piece: 'B', hunt: 0, shelter: 0, trade: 12 },
};
const HUNT = { n: 1, b: 1, r: 1.5, q: 2 };

// Waardering vanuit wie aan zet is. character geldt voor de kleur `side`, de bot zelf.
export function evaluate(pos, character = null, side = null) {
  let score = 0;
  let pieces = 0;
  let count = 0;
  const kings = {};
  for (let sq = 0; sq < 64; sq++) {
    const piece = pos.board[sq];
    if (!piece) continue;
    const type = piece.toLowerCase();
    const white = piece !== type;
    const place = white ? sq : sq ^ 56;
    if (type === 'k') { kings[white ? 'w' : 'b'] = place; continue; }
    if (type !== 'p') { pieces += VALUES[type]; count++; }
    score += (white ? 1 : -1) * (VALUES[type] + TABLES[type][place]);
  }
  const table = pieces <= 2600 ? KING_END : TABLES.k;
  score += table[kings.w] - table[kings.b];
  if (pieces && pieces <= 1000 && Math.abs(score) > 350) score += chase(kings, score);
  if (pos.checks) score += CHECK_VALUE[pos.checks.w] - CHECK_VALUE[pos.checks.b];
  if (character) score += (side === 'w' ? 1 : -1) * flavour(pos.board, character, side, kings, count);
  return pos.turn === 'w' ? score : -score;
}
const CHECK_VALUE = [0, 80, 260, 0]; // elke keer schaak brengt de winst dichterbij

// Met een gewonnen eindspel: drijf de verliezende koning naar de rand, met je eigen koning erbij.
function chase(kings, score) {
  const [strong, weak] = score > 0 ? [kings.w, kings.b ^ 56] : [kings.b ^ 56, kings.w];
  const distance = Math.abs((strong >> 3) - (weak >> 3)) + Math.abs((strong & 7) - (weak & 7));
  const edge = Math.abs((weak >> 3) - 3.5) + Math.abs((weak & 7) - 3.5);
  return Math.sign(score) * (edge * 14 + (14 - distance) * 6);
}

function flavour(board, { hunt, shelter, trade }, side, kings, count) {
  const own = side === 'w' ? kings.w : kings.b ^ 56;
  const rival = side === 'w' ? kings.b ^ 56 : kings.w;
  let score = trade * (14 - count);
  if (hunt) {
    for (let sq = 0; sq < 64; sq++) {
      const piece = board[sq];
      if (!piece || colorOf(piece) !== side) continue;
      const near = 5 - Math.max(Math.abs((sq >> 3) - (rival >> 3)), Math.abs((sq & 7) - (rival & 7)));
      if (near > 0) score += hunt * near * (HUNT[piece.toLowerCase()] ?? 0);
    }
  }
  if (shelter) {
    const [pawn, ahead] = side === 'w' ? ['P', -8] : ['p', 8];
    for (const dc of [-1, 0, 1]) {
      const c = (own & 7) + dc;
      if (c >= 0 && c < 8 && board[(own & 56) + ahead + c] === pawn) score += shelter;
    }
  }
  return score;
}

// Eerst de beloftevolle zetten: duur stuk slaan met een goedkoop stuk, en promoties.
function promise(pos, move) {
  const target = move.enPassant ? 'p' : move.castle ? null : pos.board[move.to]?.toLowerCase();
  return (target ? 10 * VALUES[target] - VALUES[pos.board[move.from].toLowerCase()] + 1000 : 0)
    + (move.promotion ? VALUES[move.promotion] * 10 : 0);
}
const ordered = (pos, moves) => moves
  .map((move) => [promise(pos, move), move])
  .sort((a, b) => b[0] - a[0])
  .map(([, move]) => move);

class OutOfTime extends Error {}

function createSearch(deadline, calm, character, side) {
  let nodes = 0;
  const tick = () => {
    if ((++nodes & 255) === 0 && Date.now() > deadline) throw new OutOfTime();
  };

  // Rekent alleen slagen en promoties door, zodat de bot niet midden in een ruil stopt.
  function settle(pos, alpha, beta) {
    tick();
    if (threeChecks(pos)) return -MATE / 2 - 1000;
    const still = evaluate(pos, character, side);
    if (!calm || still >= beta) return still;
    let best = still;
    const loud = pseudoMoves(pos).filter((m) => (pos.board[m.to] && !m.castle) || m.enPassant || m.promotion === 'q');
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
    if (threeChecks(pos)) return ply - MATE;
    if (pos.halfmoves >= 100 || deadPosition(pos)) return 0;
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

// Waardeert elke zet, de beste vooraan. positions: alle posities van de partij, de huidige als laatste.
function rank(positions, { depth: maxDepth, noise, calm, time, character }, random) {
  const pos = positions.at(-1);
  const seen = positions.map(positionKey);
  const search = createSearch(Date.now() + time, calm, character, pos.turn);
  let moves = ordered(pos, shuffle(legalMoves(pos), random)).map((move) => {
    const next = applyMove(pos, move);
    const key = positionKey(next);
    return { move, next, score: 0, repeats: seen.filter((k) => k === key).length >= 2 };
  });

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
      if (moves[0]?.score > MATE / 2) break; // gedwongen mat gevonden
    } catch (error) {
      if (!(error instanceof OutOfTime)) throw error;
      break; // houd het resultaat van de vorige diepte
    }
  }
  return moves;
}

// Kiest een zet, zoals 'e2e4'.
export function chooseMove(positions, levelName, { time = Infinity, random = Math.random, character = 'sam' } = {}) {
  const level = LEVELS[levelName];
  const legal = legalMoves(positions.at(-1));
  if (!legal.length) return null;
  if (level.wild && random() < level.wild) return moveId(legal[Math.floor(random() * legal.length)]);
  // Wat variatie in de opening, zodat niet elke partij gelijk begint.
  const opening = positions.length <= 6;
  const [best] = rank(positions, {
    ...level,
    noise: level.noise || (opening ? 20 : 0),
    depth: opening ? Math.min(level.depth, 3) : level.depth,
    time: Math.min(level.time, time),
    character: character === 'sam' ? null : CHARACTERS[character],
  }, random);
  return moveId(best.move);
}

// De waarde van de stelling voor wie aan zet is, met de beste zet erbij.
export function analyse(positions, { time = 300 } = {}) {
  const status = gameStatus(positions);
  if (status.over) return { score: status.winner ? -MATE : 0, best: null };
  const [best] = rank(positions, { depth: 8, noise: 0, calm: true, time }, Math.random);
  return { score: best.score, best: moveId(best.move) };
}

// Neemt de bot remise aan? Ja als hij slechter staat, of als het laat in de partij gelijk is.
export function acceptsDraw(positions) {
  const score = -analyse(positions).score; // jij bent aan zet, dus omgekeerd voor de bot
  return score <= -100 || (positions.length > 60 && score <= 30);
}

// Beantwoordt een vraag van de pagina, in de worker of op de pagina zelf.
export function answer({ kind, moves, fen, level, character, time }) {
  const { positions } = new Game(moves, null, fen);
  if (kind === 'draw') return acceptsDraw(positions);
  return kind === 'analyse' ? analyse(positions, { time }) : chooseMove(positions, level, { time, character });
}
