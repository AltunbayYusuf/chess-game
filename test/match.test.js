import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptsDraw, analyse } from '../src/bot.js';
import { Clock } from '../src/clock.js';
import { parseFen, premoveTargets, squareIndex, squareName } from '../src/engine.js';
import { Game } from '../src/game.js';
import { countResults, mergeGames } from '../src/history.js';
import { dayName, mergeDays, streak } from '../src/progress.js';
import { accuracy, judge, winChance } from '../src/review.js';

test('extra tijd komt erbij na je eigen zet', () => {
  const clock = new Clock(1, null, 2000);
  clock.press(0); // de eerste zet van wit: de klok liep nog niet
  assert.equal(clock.left('w', 0), 60_000);
  clock.start('b', 0);
  clock.press(5000);
  clock.start('w', 5000);
  assert.equal(clock.left('b', 9000), 57_000);
  assert.equal(clock.left('w', 9000), 56_000);
});

test('opgeven geeft de ander de winst, ook met een kale koning', () => {
  const game = new Game([], null, '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1');
  game.resign('w');
  assert.deepEqual([game.status.over, game.status.reason, game.status.winner], [true, 'resign', 'b']);
  assert.equal(game.play('e2e4'), false);
  assert.equal(game.undo(), false);
});

test('remise afspreken en een afgelopen partij blijft zoals hij is', () => {
  const game = new Game(['e2e4']);
  game.agreeDraw();
  game.resign('b');
  assert.deepEqual([game.status.reason, game.status.winner], ['agreed', null]);
});

test('een zet klaarzetten mag door andere stukken heen, maar niet tegen de loop van het stuk in', () => {
  const from = (fen, sq) => premoveTargets(parseFen(fen), squareIndex(sq)).map(squareName).sort();
  const start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  assert.deepEqual(from(start, 'e2'), ['d3', 'e3', 'e4', 'f3']);
  assert.deepEqual(from(start, 'e7'), ['d6', 'e5', 'e6', 'f6']);
  assert.deepEqual(from(start, 'g1'), ['e2', 'f3', 'h3']);
  assert.equal(from(start, 'a1').length, 14);
  assert.ok(from(start, 'e1').includes('g1'));
  assert.ok(!from(start.replace('KQkq', '-'), 'e1').includes('g1'));
});

test('nakijken herkent een blunder en de beste zet', () => {
  // Herdersmat: 3... Nf6 laat mat op f7 toe.
  const game = new Game(['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5f7']);
  const at = (n) => analyse(game.positions.slice(0, n + 1), { time: 300 });
  assert.equal(judge('g8f6', at(5), at(6)).label, 'blunder');
  assert.equal(judge('h5f7', at(6), at(7)).label, 'best');
  assert.equal(Math.round(winChance(0)), 50);
  assert.equal(accuracy([]), null);
  assert.ok(accuracy([0, 0]) === 100 && accuracy([40]) < 20);
});

test('de bot neemt remise alleen aan als hij slechter staat', () => {
  assert.equal(acceptsDraw([parseFen('4k3/8/8/8/8/8/PPP5/4K2R w - - 0 1')]), true);
  assert.equal(acceptsDraw([parseFen('4k2r/ppp5/8/8/8/8/8/4K3 w - - 0 1')]), false);
});

test('partijen samenvoegen en resultaten tellen', () => {
  const record = (id, at, winner, bot = { color: 'b', level: 3 }) => ({ id, at, winner, bot, moves: 'e2e4 e7e5' });
  const merged = mergeGames([record('a', 1, 'b'), record('b', 2, null)], [record('a', 3, 'w'), record('c', 4, 'w', null), { id: 'kapot' }]);
  assert.deepEqual(merged.map((r) => r.id), ['c', 'a', 'b']);
  const stats = countResults(merged);
  assert.deepEqual(stats.levels[3], { win: 1, draw: 1, loss: 0 });
  assert.equal(stats.friends, 1);
});

test('de reeks telt dagen op rij, ook over de zomertijd heen', () => {
  const days = mergeDays(['2026-03-28', '2026-03-30'], ['2026-03-29', '2026-03-29', 'onzin']);
  assert.equal(streak(days, '2026-03-30'), 3);
  assert.equal(streak(days, '2026-03-31'), 3); // vandaag nog niet gedaan
  assert.equal(streak(days, '2026-04-01'), 0);
  assert.equal(dayName(new Date(2026, 0, 5)), '2026-01-05');
});
