import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, chooseMove, evaluate } from '../src/bot.js';
import { START_FEN, applyMove, gameStatus, legalMoves, moveId, parseFen } from '../src/engine.js';
import { Game } from '../src/game.js';

const best = (fen, level = 'hard', time = 400) => chooseMove([parseFen(fen)], level, { time });

test('de beginstelling is gelijk', () => assert.equal(evaluate(parseFen(START_FEN)), 0));

test('gemiddeld en moeilijk zien mat in één', () => {
  for (const level of ['medium', 'hard']) {
    assert.equal(best('6k1/5ppp/8/8/8/8/8/K2R4 w - - 0 1', level), 'd1d8');
  }
});

test('moeilijk zet mat in twee, wat de tegenstander ook doet', () => {
  const start = parseFen('7k/8/8/8/8/8/R7/1R5K w - - 0 1');
  const play = (pos, id) => applyMove(pos, legalMoves(pos).find((m) => moveId(m) === id));
  const after = play(start, chooseMove([start], 'hard', { time: 5000 }));
  for (const reply of legalMoves(after)) {
    const pos = applyMove(after, reply);
    const last = play(pos, chooseMove([pos], 'hard', { time: 5000 }));
    assert.equal(gameStatus([last]).reason, 'checkmate');
  }
});

test('pakt een gratis dame, maar laat een gedekte pion staan', () => {
  assert.equal(best('4k3/8/8/3q4/4P3/8/8/4K3 w - - 0 1'), 'e4d5');
  assert.notEqual(best('4k3/8/2p5/3p4/8/8/3Q4/4K3 w - - 0 1', 'medium'), 'd2d5');
});

test('elk niveau speelt een hele partij met alleen geldige zetten', () => {
  for (const level of Object.keys(LEVELS)) {
    const game = new Game();
    for (let i = 0; i < 30 && !game.status.over; i++) {
      const id = chooseMove(game.positions, level, { time: 20 });
      assert.equal(game.play(id), true, `${level}: ${id}`);
    }
  }
});
