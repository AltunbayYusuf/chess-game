import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { soundFor } from '../src/sound.js';

const soundAfter = (...moves) => {
  const game = new Game(moves);
  assert.equal(game.moves.length, moves.length);
  return soundFor(game.lastMove, game.status);
};

test('elke soort zet krijgt het juiste geluid', () => {
  assert.equal(soundAfter('e2e4'), 'move');
  assert.equal(soundAfter('e2e4', 'd7d5', 'e4d5'), 'capture');
  assert.equal(soundAfter('e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'a7a6', 'e1g1'), 'castle');
});

test('slaan met schaak laat beide horen, en schaakmat klinkt als schaak', () => {
  assert.equal(soundAfter('e2e4', 'f7f6', 'd1h5'), 'check');
  assert.equal(soundAfter('e2e4', 'e7e5', 'd1h5', 'b8c6', 'h5f7'), 'captureCheck');
  assert.equal(soundAfter('f2f3', 'e7e5', 'g2g4', 'd8h4'), 'check');
});

test('remise heeft een eigen geluid', () => {
  const dance = ['g1f3', 'g8f6', 'f3g1', 'f6g8'];
  assert.equal(soundAfter(...dance, ...dance), 'end');
});
