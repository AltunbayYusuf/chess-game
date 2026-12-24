import test from 'node:test';
import assert from 'node:assert/strict';
import { START_FEN, applyMove, gameStatus, legalMoves, moveId, parseFen, toFen, toSan } from '../src/engine.js';
import { Game } from '../src/game.js';

// Perft telt alle mogelijke zettenreeksen tot een diepte. De aantallen zijn bekende
// referentiewaarden, dus één fout in een regel valt hier meteen op.
function perft(pos, depth) {
  const moves = legalMoves(pos);
  if (depth === 1) return moves.length;
  return moves.reduce((sum, m) => sum + perft(applyMove(pos, m), depth - 1), 0);
}

const PERFT = [
  ['beginstelling', START_FEN, [20, 400, 8902]],
  ['rokade en penningen', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
  ['en passant', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
  ['promotie', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
];
for (const [name, fen, counts] of PERFT) {
  test(`perft: ${name}`, () => {
    counts.forEach((count, i) => assert.equal(perft(parseFen(fen), i + 1), count));
  });
}

const statusOf = (fen) => gameStatus([parseFen(fen)]);
const san = (fen, id) => {
  const pos = parseFen(fen);
  return toSan(pos, legalMoves(pos).find((m) => moveId(m) === id));
};

test('FEN heen en terug', () => assert.equal(toFen(parseFen(START_FEN)), START_FEN));

test('herdersmat eindigt de partij', () => {
  const game = new Game(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5f7']);
  assert.equal(game.lastMove.san, 'Qxf7#');
  assert.equal(game.status.winner, 'w');
  assert.equal(game.play('e8f7'), false);
});

test('pat, te weinig materiaal en vijftig zetten zijn remise', () => {
  assert.equal(statusOf('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').reason, 'stalemate');
  assert.equal(statusOf('7k/8/8/8/8/8/8/KB6 w - - 0 1').reason, 'material');
  assert.equal(statusOf('7k/8/8/8/8/8/8/KNN5 w - - 0 1').over, false);
  assert.equal(statusOf('7k/8/8/8/8/8/8/KR6 w - - 100 80').reason, 'fifty');
});

test('drie keer dezelfde stelling is remise', () => {
  const dance = ['g1f3', 'g8f6', 'f3g1', 'f6g8'];
  assert.equal(new Game(dance).status.over, false);
  assert.equal(new Game([...dance, ...dance]).status.reason, 'repetition');
});

test('notatie', () => {
  assert.equal(san('4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1', 'e1g1'), 'O-O');
  assert.equal(san('4k3/8/8/8/8/8/4K3/R6R w - - 0 1', 'a1d1'), 'Rad1');
  assert.equal(san('4k3/P7/8/8/8/8/8/4K3 w - - 0 1', 'a7a8q'), 'a8=Q+');
  assert.equal(san('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'e5d6'), 'exd6');
});

test('terugnemen herstelt de vorige stelling', () => {
  const game = new Game(['e2e4']);
  assert.equal(game.undo(), true);
  assert.equal(toFen(game.position), START_FEN);
  assert.equal(game.undo(), false);
});
