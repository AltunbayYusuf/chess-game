import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS, chooseMove } from '../src/bot.js';
import { START_FEN, applyMove, legalMoves, parseFen, toFen } from '../src/engine.js';
import { Game } from '../src/game.js';
import { chess960Fen, startFen } from '../src/variants.js';

function perft(pos, depth) {
  const moves = legalMoves(pos);
  if (depth === 1) return moves.length;
  return moves.reduce((sum, m) => sum + perft(applyMove(pos, m), depth - 1), 0);
}

// Bekende referentiewaarden voor Chess960: pas deze getallen nooit aan.
const PERFT = [
  ['bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR w KQkq - 2 9', [21, 528, 12189]],
  ['2nnrbkr/p1qppppp/8/1ppb4/6PP/3PP3/PPP2P2/BQNNRBKR w KQkq - 1 9', [21, 807, 18002]],
];
PERFT.forEach(([fen, counts], i) => test(`perft Chess960: ${i + 1}`, () => {
  counts.forEach((count, depth) => assert.equal(perft(parseFen(fen), depth + 1), count));
}));

test('een Chess960-stelling klopt altijd', () => {
  const seen = new Set();
  for (let i = 0; i < 300; i++) {
    const back = chess960Fen().split('/')[0];
    seen.add(back);
    assert.equal([...back].sort().join(''), 'bbknnqrr');
    assert.notEqual(back.indexOf('b') % 2, back.lastIndexOf('b') % 2);
    assert.ok(back.indexOf('r') < back.indexOf('k') && back.indexOf('k') < back.lastIndexOf('r'));
  }
  assert.ok(seen.size > 100);
});

test('rokeren in Chess960: koning op de eigen toren, en er wordt niets geslagen', () => {
  const game = new Game([], null, '4k3/8/8/8/8/8/8/5KR1 w K - 0 1');
  assert.ok(game.play('f1g1'));
  assert.equal(game.lastMove.san, 'O-O');
  assert.equal(game.lastMove.captured, null);
  assert.equal(toFen(game.position), '4k3/8/8/8/8/8/8/5RK1 b - - 1 1');
});

test('drie keer schaak wint', () => {
  const game = new Game([], null, '4k3/8/8/8/8/8/8/R3K3 w - - 0 1 +2+0');
  assert.ok(game.play('a1a8'));
  assert.deepEqual([game.status.reason, game.status.winner], ['threeChecks', 'w']);
  assert.equal(toFen(game.position).split(' ')[6], '+3+0');
  assert.equal(new Game(['e2e4', 'd7d5', 'f1b5'], null, startFen('threeCheck')).position.checks.w, 1);
});

test('de bot pakt de derde keer schaak en houdt hem tegen', () => {
  const fen = 'rnbqkbnr/ppp2ppp/8/3pp3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3 +2+0';
  const next = new Game([], null, fen);
  next.play(chooseMove(next.positions, 10, { time: 1000 }));
  assert.equal(next.status.reason, 'threeChecks');
});

test('elk karakter speelt geldige zetten in elke spelvorm', () => {
  for (const character of Object.keys(CHARACTERS)) {
    for (const fen of [START_FEN, startFen('chess960'), startFen('threeCheck')]) {
      const game = new Game([], null, fen);
      for (let i = 0; i < 16 && !game.status.over; i++) {
        assert.ok(game.play(chooseMove(game.positions, 6, { character })), `${character} ${fen}`);
      }
    }
  }
});
