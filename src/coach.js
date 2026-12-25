// Wat de coach bij het nakijken over een zet vertelt. Kent het scherm niet.
import { applyMove, colorOf, inCheck, legalMoves, moveId, pseudoMoves, toSan } from './engine.js';
import { WORTH, gainOn, passed, sacrifice } from './review.js';

const THE = { p: 'de pion', n: 'het paard', b: 'de loper', r: 'de toren', q: 'de dame', k: 'de koning' };
const A = { p: 'een pion', n: 'een paard', b: 'een loper', r: 'een toren', q: 'een dame' };
const MATE = 50_000; // vanaf deze score is er gedwongen mat

const typeAt = (pos, sq) => pos.board[sq].toLowerCase();

// Waarom een zet nuttig is, als vervolg op 'dat ...', of null als er niets opvalt.
export function reasonFor(pos, move) {
  const next = applyMove(pos, move);
  if (inCheck(next) && !legalMoves(next).length) return 'zet mat';
  if (move.promotion) return `maakt ${A[move.promotion]} van de pion`;
  if (move.castle) return 'brengt de koning in veiligheid';
  const type = typeAt(pos, move.from);
  const taken = move.enPassant ? 'p' : pos.board[move.to]?.toLowerCase();
  if (taken) {
    const back = gainOn(next, move.to);
    if (WORTH[taken] > back) return `wint ${back ? 'materiaal' : A[taken]}`;
    if (WORTH[taken] === back) return taken === type ? `ruilt ${THE[type]}` : `ruilt ${THE[type]} voor ${THE[taken]}`;
  }
  // Wat het gezette stuk nu aanvalt en echt kan winnen.
  const aimed = pseudoMoves(passed(next)).filter((m) => m.from === move.to && next.board[m.to] && !m.castle);
  const targets = [...new Set(aimed.map((m) => m.to))].filter((sq) => next.board[sq].toLowerCase() === 'k' || gainOn(passed(next), sq) >= 2);
  if (targets.length > 1 && !gainOn(next, move.to)) return `valt twee stukken tegelijk aan: ${targets.slice(0, 2).map((sq) => THE[typeAt(next, sq)]).join(' en ')}`;
  if (inCheck(next)) return 'geeft schaak';
  if (type !== 'k' && gainOn(passed(pos), move.from) >= 2 && !gainOn(next, move.to)) return `brengt ${THE[type]} in veiligheid`;
  if (targets.length) return `valt ${THE[typeAt(next, targets[0])]} aan`;
  const home = colorOf(pos.board[move.from]) === 'w' ? 7 : 0;
  if ('nb'.includes(type) && move.from >> 3 === home) return 'brengt een nieuw stuk in het spel';
  if (type === 'p' && [27, 28, 35, 36].includes(move.to)) return 'pakt ruimte in het centrum';
  return null;
}

const find = (pos, id) => (id ? legalMoves(pos).find((m) => moveId(m) === id) : null);

// pos en next: de stelling voor en na de zet. before en after: de waarderingen daarvan.
// who en rival: hoe de speler en de tegenstander heten; who is null als jij het zelf bent.
export function explain({ kind, pos, next, move, before, after, who, rival, opening }) {
  const why = reasonFor(pos, move);
  const helps = why ? ` Dat ${why}.` : '';
  if (kind === 'book') return `Deze zet hoort bij ${opening ?? 'een bekende opening'}. Zo wordt het vaak gespeeld.`;
  if (kind === 'brilliant') {
    const given = sacrifice(pos, move);
    return `${who ?? 'Je'} geeft ${A[given]} weg, en juist dat is de sterkste zet!${why?.startsWith('ruilt') ? '' : helps}`;
  }
  if (kind === 'best') return `Dit is de sterkste zet.${helps}`;

  const better = find(pos, before.best);
  const betterWhy = better && reasonFor(pos, better);
  const advice = better ? ` Beter was ${toSan(pos, better)}${betterWhy ? `: dat ${betterWhy}` : ''}.` : '';
  if (kind === 'good') return `Een prima zet.${helps}`;
  if (kind === 'inaccuracy') return `Dit kan, maar er was iets beters.${advice}`;
  if (kind === 'miss') return `${rival} maakte net een fout, maar ${who ?? 'jij'} pakte die kans niet.${advice}`;

  const reply = find(next, after.best);
  const replyWhy = reply && reasonFor(next, reply);
  let danger = '';
  if (after.score > MATE) danger = replyWhy === 'zet mat' ? ` ${rival} kan nu mat zetten met ${toSan(next, reply)}.` : ` ${rival} kan nu mat afdwingen.`;
  else if (reply) danger = ` ${rival} kan nu ${toSan(next, reply)} spelen${replyWhy ? `, en dat ${replyWhy}` : ''}.`;
  return `${kind === 'blunder' ? 'Deze zet kost veel.' : 'Deze zet geeft iets weg.'}${danger}${advice}`;
}
