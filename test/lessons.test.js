import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, goodMoves } from '../src/lessons.js';
import { gameStatus, parseFen } from '../src/engine.js';
import { Game } from '../src/game.js';
import { weekReport } from '../src/week.js';

test('elke opdracht in de lessen is een geldige stelling met een goede zet', () => {
  for (const lesson of LESSONS) {
    for (const step of lesson.steps) {
      assert.equal(gameStatus([parseFen(step.fen)]).over, false, step.text);
      const moves = goodMoves(step);
      assert.ok(moves.length > 0, `${lesson.name}: ${step.text}`);
      // Een goede zet mag de partij alleen beëindigen als mat de bedoeling is.
      for (const id of moves) assert.equal(new Game([id], null, step.fen).status.reason ?? null, step.task === 'mate' ? 'checkmate' : null, `${step.text} ${id}`);
    }
  }
  const first = (id, step) => goodMoves(LESSONS.find((l) => l.id === id).steps[step]);
  assert.deepEqual(first('pion', 1), ['e2e4']);
  assert.deepEqual(first('uit-schaak', 2), ['a4e8']);
  assert.deepEqual(first('rokade', 0).length, 1);
  assert.deepEqual(first('mat', 1), ['a1a8']);
});

test('het weekoverzicht telt alleen de laatste zeven dagen', () => {
  const now = new Date(2026, 11, 25, 12).getTime();
  const day = 86_400_000;
  const mistake = (id, played, at, done = false) => ({ id, played, at, done });
  const week = weekReport({
    games: [],
    days: ['2026-12-25', '2026-12-20', '2026-12-10'],
    mistakes: { items: [mistake('a:30', 'Nf3', now - day, true), mistake('b:40', 'Nxe5', now - day), mistake('c:10', 'd4', now - 2 * day), mistake('d:30', 'Qh5', now - 9 * day)] },
  }, now);
  assert.equal(week.solved, 2);
  assert.equal(week.mistakes, 3);
  assert.equal(week.fixed, 1);
  assert.equal(week.piece, 'je paarden');
  assert.equal(week.phase, 'in het middenspel');
});
