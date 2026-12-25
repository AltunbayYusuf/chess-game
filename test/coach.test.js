import assert from 'node:assert/strict';
import test from 'node:test';
import { analyse } from '../src/bot.js';
import { explain, reasonFor } from '../src/coach.js';
import { START_FEN, legalMoves, moveId, parseFen, toFen } from '../src/engine.js';
import { Game } from '../src/game.js';
import { bookMoves } from '../src/opening-names.js';
import { gainOn, judge, kindOf, sacrifice } from '../src/review.js';

const pick = (pos, id) => legalMoves(pos).find((m) => moveId(m) === id);
const at = (fen, id) => { const pos = parseFen(fen); return [pos, pick(pos, id)]; };

test('een offer is een stuk dat je echt weggeeft', () => {
  // Legals mat: Nxe5 laat de dame op d1 instaan.
  const legal = new Game(['e2e4', 'e7e5', 'g1f3', 'd7d6', 'f1c4', 'c8g4', 'b1c3', 'g7g6']);
  assert.equal(sacrifice(legal.position, pick(legal.position, 'f3e5')), 'q');
  // Een gewone ruil en een gedekt stuk zijn geen offer.
  assert.equal(sacrifice(...at('3qk3/8/8/8/8/8/8/3QK3 w - - 0 1', 'd1d8')), null);
  assert.equal(sacrifice(new Game().position, pick(new Game().position, 'g1f3')), null);
  // Het paard staat al aangevallen: het ergens anders laten slaan is geen offer.
  assert.equal(sacrifice(...at('4k3/8/8/3p1p2/4N3/8/8/4K3 w - - 0 1', 'e4f6')), null);
});

test('wat slaan op een veld oplevert telt het terugslaan mee', () => {
  assert.equal(gainOn(parseFen('4k3/2p5/3p4/8/8/8/3Q4/4K3 w - - 0 1'), 19), 0);
  assert.equal(gainOn(parseFen('4k3/8/3p4/8/8/8/3Q4/4K3 w - - 0 1'), 19), 1);
});

const judged = (moves) => {
  const game = new Game(moves);
  const n = game.moves.length;
  const score = (i) => analyse(game.positions.slice(0, i + 1), { time: 400 });
  const scores = [n - 2, n - 1, n].map(score);
  const ids = game.moves.map((m) => m.id);
  const previous = judge(ids[n - 2], scores[0], scores[1]);
  const verdict = judge(ids[n - 1], scores[1], scores[2]);
  const about = { verdict, previous, before: scores[1], after: scores[2], pos: game.positions[n - 1], next: game.position, move: game.moves[n - 1] };
  const kind = kindOf({ ...about, known: false });
  return [kind, explain({ ...about, kind, who: null, rival: 'Sam', opening: null })];
};

test('de coach herkent briljant, gemiste kans en blunder en legt ze uit', () => {
  const [brilliant, praise] = judged(['e2e4', 'e7e5', 'g1f3', 'd7d6', 'f1c4', 'c8g4', 'b1c3', 'g7g6', 'f3e5']);
  assert.equal(brilliant, 'brilliant');
  assert.match(praise, /^Je geeft een dame weg/);
  // Zwart laat mat op f7 toe, wit speelt iets anders.
  const [blunder, warning] = judged(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6']);
  assert.equal(blunder, 'blunder');
  assert.match(warning, /Sam kan nu mat zetten met Qxf7#/);
  const [miss, regret] = judged(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5e2']);
  assert.equal(miss, 'miss');
  assert.match(regret, /Sam maakte net een fout, maar jij pakte die kans niet\. Beter was Qxf7#: dat zet mat\./);
});

test('de coach zegt waarom een zet nuttig is', () => {
  assert.equal(reasonFor(...at('4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1', 'e1g1')), 'brengt de koning in veiligheid');
  assert.equal(reasonFor(...at(START_FEN, 'g1f3')), 'brengt een nieuw stuk in het spel');
  assert.equal(reasonFor(...at('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', 'd5c7')), 'valt twee stukken tegelijk aan: de toren en de koning');
  assert.equal(reasonFor(...at('4k3/8/8/3r4/8/8/8/3QK3 w - - 0 1', 'd1d5')), 'wint een toren');
});

test('boekzetten lopen tot de laatste bekende stelling', () => {
  const count = (moves) => bookMoves(new Game(moves).positions.map(toFen));
  assert.equal(count([]), -1);
  assert.equal(count(['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'h2h4']), 6);
});

test('gekkenmat is geen boekzet', () => {
  const pos = new Game(['f2f3', 'e7e5', 'g2g4']).position;
  assert.equal(kindOf({ verdict: { label: 'best', loss: 0 }, previous: null, before: { score: 99999 }, after: { score: -100000 }, pos, move: pick(pos, 'd8h4'), known: true }), 'best');
});
