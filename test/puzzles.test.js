import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { DAILY_PUZZLES } from '../src/daily-puzzles.js';
import { PUZZLES, THEMES } from '../src/puzzles.js';

test('101 verschillende puzzels, steeds moeilijker', () => {
  assert.equal(PUZZLES.length, 101);
  assert.equal(new Set(PUZZLES.map(([id]) => id)).size, 101);
  PUZZLES.forEach(([, , , rating], i) => i && assert.ok(rating > PUZZLES[i - 1][3], `level ${i}`));
});

test('de dagpuzzels zijn allemaal anders dan elkaar en dan de levels', () => {
  const ids = [...PUZZLES, ...DAILY_PUZZLES].map(([id]) => id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(DAILY_PUZZLES.length >= 365);
});

test('elke oplossing bestaat uit geldige zetten en matpuzzels eindigen met mat', () => {
  [...PUZZLES, ...DAILY_PUZZLES].forEach(([, fen, line, , theme], level) => {
    const game = new Game([], null, fen);
    const moves = line.split(' ');
    assert.equal(moves.length % 2, 0, `level ${level}: jij hebt de laatste zet`);
    for (const id of moves) assert.ok(game.play(id), `level ${level}: ${id}`);
    assert.ok(THEMES[theme], `level ${level}: ${theme}`);
    const mateIn = theme.match(/^mateIn(\d)$/);
    if (mateIn) {
      assert.equal(game.status.reason, 'checkmate', `level ${level}`);
      assert.equal(moves.length / 2, Number(mateIn[1]), `level ${level}`);
    }
  });
});
