// Beoordeelt de zetten van een partij, op basis van de waardering van elke stelling.
import { applyMove, colorOf, legalMoves, opponent } from './engine.js';

export const WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

// Het oordeel dat de coach geeft, van mooi naar slecht. bad: er was een duidelijk betere zet.
export const KINDS = {
  brilliant: { name: 'Briljant', sign: '!!' },
  best: { name: 'Beste zet', sign: '★' },
  good: { name: 'Goed', sign: '✓' },
  book: { name: 'Boekzet', sign: '' },
  inaccuracy: { name: 'Onnauwkeurig', sign: '?!', bad: true },
  mistake: { name: 'Fout', sign: '?', bad: true },
  miss: { name: 'Gemiste kans', sign: '✕', bad: true },
  blunder: { name: 'Blunder', sign: '??', bad: true },
};

// Winstkans in procenten bij een score in honderdsten van een pion. Formule van Lichess
// (https://lichess.org/page/accuracy): een pion verliezen telt zwaarder als het nog gelijk staat.
export function winChance(score) {
  const capped = Math.max(-1000, Math.min(1000, score));
  return 100 / (1 + Math.exp(-0.00368208 * capped));
}

// before en after: { score, best } van de stelling voor en na de zet, elk voor wie daar aan zet is.
export function judge(id, before, after) {
  const loss = id === before.best ? 0 : Math.max(0, winChance(before.score) - winChance(-after.score));
  let label = 'good';
  if (id === before.best) label = 'best';
  else if (loss >= 15) label = 'blunder';
  else if (loss >= 10) label = 'mistake';
  else if (loss >= 5) label = 'inaccuracy';
  return { label, loss };
}

// Wat wie aan zet is wint door op dit veld te slaan, als beide kanten verstandig terugslaan.
export function gainOn(pos, sq) {
  const target = pos.board[sq];
  if (!target || colorOf(target) === pos.turn) return 0;
  const [cheapest] = legalMoves(pos).filter((m) => m.to === sq && !m.castle)
    .sort((a, b) => WORTH[pos.board[a.from].toLowerCase()] - WORTH[pos.board[b.from].toLowerCase()]);
  if (!cheapest) return 0;
  return Math.max(0, WORTH[target.toLowerCase()] - gainOn(applyMove(pos, cheapest), sq));
}

// Dezelfde stelling met de ander aan zet: zo zie je wat er al in gevaar stond.
export const passed = (pos) => ({ ...pos, turn: opponent(pos.turn), enPassant: null });

// Het stuk dat met deze zet echt geofferd wordt ('n', 'b', 'r' of 'q'), of null.
export function sacrifice(pos, move) {
  if (move.promotion || move.castle) return null;
  const type = pos.board[move.from].toLowerCase();
  const captured = pos.board[move.to] ? WORTH[pos.board[move.to].toLowerCase()] : 0;
  const next = applyMove(pos, move);
  const threatened = passed(pos);
  // Stond het stuk al in gevaar, dan is het geen offer maar een stuk dat toch verloren ging.
  if (gainOn(threatened, move.from) >= 2) return null;
  let given = type !== 'p' && type !== 'k' && gainOn(next, move.to) - captured >= 2 ? type : null;
  for (let sq = 0; sq < 64; sq++) {
    const piece = next.board[sq];
    if (!piece || sq === move.to || colorOf(piece) !== pos.turn || WORTH[piece.toLowerCase()] <= WORTH[given ?? 'p']) continue;
    if (gainOn(next, sq) - captured >= 2 && gainOn(threatened, sq) < 2) given = piece.toLowerCase();
  }
  return given;
}

const material = (pos, side) => pos.board.reduce((sum, piece) => sum + (piece ? (colorOf(piece) === side ? 1 : -1) * WORTH[piece.toLowerCase()] : 0), 0);

// Het oordeel van de coach over één zet. verdict en previous komen uit judge (previous is de
// zet van de tegenstander ervoor), before en after zijn de waarderingen, known: een boekzet.
export function kindOf({ verdict, previous, before, after, pos, move, known }) {
  const mate = after.score < -50_000; // ook gekkenmat staat in de lijst met openingen
  if (known && !mate && verdict.loss < 10) return 'book';
  const chance = 100 - winChance(after.score);
  if (verdict.loss < 2 && chance >= 45 && material(pos, pos.turn) <= 4 && legalMoves(pos).length > 1 && sacrifice(pos, move)) return 'brilliant';
  if (verdict.loss >= 10 && previous?.loss >= 10 && winChance(before.score) >= 55 && chance >= 30) return 'miss';
  return verdict.label;
}

// Gemiddelde nauwkeurigheid in procenten, of null zonder zetten.
export function accuracy(losses) {
  if (!losses.length) return null;
  const each = losses.map((loss) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669)));
  return Math.round(each.reduce((sum, value) => sum + value, 0) / each.length);
}
