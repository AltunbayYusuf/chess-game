import test from 'node:test';
import assert from 'node:assert/strict';
import { pairState, schedule, standings } from '../src/cup.js';
import { START_FEN } from '../src/engine.js';

test('in een toernooi speelt iedereen één keer tegen iedereen, hooguit één partij per ronde', () => {
  for (let count = 2; count <= 8; count++) {
    const ids = Array.from({ length: count }, (_, i) => `s${i}`);
    const rounds = schedule(ids);
    const keys = rounds.flat().map((g) => g.key);
    assert.equal(keys.length, count * (count - 1) / 2);
    assert.equal(new Set(keys).size, keys.length);
    for (const games of rounds) {
      const seated = games.flatMap((g) => [g.w, g.b]);
      assert.equal(new Set(seated).size, seated.length);
    }
    const whites = ids.map((id) => rounds.flat().filter((g) => g.w === id).length);
    assert.ok(Math.max(...whites) - Math.min(...whites) <= 2, `wit verdeeld bij ${count}: ${whites}`);
    assert.deepEqual(schedule([...ids].reverse()), rounds); // bij elke speler dezelfde rondes
  }
});

test('de stand volgt uit de partijen zelf', () => {
  const rounds = schedule(['a', 'b', 'c']);
  const pair = rounds.flat().find((g) => g.key === 'a_b');
  const room = { fen: START_FEN, w: pair.w, b: pair.b };
  assert.equal(pairState(pair, null).stage, 'open');
  assert.equal(pairState(pair, { ...room, b: undefined }).stage, 'waiting');
  assert.equal(pairState(pair, room).stage, 'playing');
  assert.equal(pairState(pair, { ...room, w: 'vreemde' }).stage, 'open');
  const mate = { ...room, moves: Object.fromEntries(['f2f3', 'e7e5', 'g2g4', 'd8h4'].map((id, i) => [`m00${i}`, { id }])) };
  assert.deepEqual(pairState(pair, mate), { stage: 'over', winner: 'b' });
  assert.deepEqual(pairState(pair, { ...room, ending: { reason: 'resign', color: 'w' } }), { stage: 'over', winner: 'b' });
  const table = standings({ a: 'Anna', b: 'Bram', c: 'Cas' }, rounds, { a_b: { stage: 'over', winner: 'b' }, a_c: { stage: 'over', winner: null } });
  assert.equal(table.reduce((sum, r) => sum + r.points, 0), 2);
  assert.equal(table[0].id, pair.b);
});
