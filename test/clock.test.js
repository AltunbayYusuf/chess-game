import test from 'node:test';
import assert from 'node:assert/strict';
import { Clock, formatTime } from '../src/clock.js';
import { canWin, parseFen } from '../src/engine.js';
import { Game } from '../src/game.js';

test('alleen de tijd van wie aan zet is loopt', () => {
  const clock = new Clock(1);
  clock.start('b', 1000);
  assert.equal(clock.left('b', 11_000), 50_000);
  assert.equal(clock.left('w', 11_000), 60_000);
  clock.start('w', 11_000);
  assert.equal(clock.left('b', 99_000), 50_000);
  clock.stop(16_000);
  assert.equal(clock.left('w', 99_000), 55_000);
  assert.equal(new Clock(1, { w: 5, b: 0 }).left('b', 0), 0);
});

test('de tijd wordt nooit negatief', () => {
  const clock = new Clock(1);
  clock.start('w', 0);
  assert.equal(clock.left('w', 70_000), 0);
});

test('tijdweergave', () => {
  assert.equal(formatTime(900_000), '15:00');
  assert.equal(formatTime(59_001), '1:00');
  assert.equal(formatTime(20_000), '0:20');
  assert.equal(formatTime(19_950), '0:20.0');
  assert.equal(formatTime(9_400), '0:09.4');
  assert.equal(formatTime(0), '0:00.0');
});

test('tijd op: de ander wint en er kan niet meer gezet worden', () => {
  const game = new Game(['e2e4']);
  game.timeOut('b');
  assert.deepEqual([game.status.reason, game.status.winner], ['timeout', 'w']);
  assert.equal(game.play('e7e5'), false);
  assert.equal(new Game(['e2e4'], { reason: 'timeout', color: 'b' }).status.reason, 'timeout');
});

test('een kale koning kan niet op tijd winnen', () => {
  const { board } = parseFen('7k/8/8/8/8/8/8/KQ6 w - - 0 1');
  assert.equal(canWin(board, 'w'), true);
  assert.equal(canWin(board, 'b'), false);
});
