import test from 'node:test';
import assert from 'node:assert/strict';
import { START_FEN } from '../src/engine.js';
import { groupTable, roomResult } from '../src/group.js';

const moves = (...ids) => Object.fromEntries(ids.map((id, i) => [`m00${i}`, { id }]));

test('de uitslag van een groepspartij komt uit de partij zelf', () => {
  const room = { w: 'a', b: 'b', fen: START_FEN, variant: 'standard' };
  assert.equal(roomResult(null), null);
  assert.equal(roomResult({ ...room, moves: moves('e2e4', 'e7e5') }), null); // loopt nog
  assert.equal(roomResult({ ...room, ending: { reason: 'resign', color: 'w' } }), null); // meteen gestopt
  assert.deepEqual(roomResult({ ...room, moves: moves('f2f3', 'e7e5', 'g2g4', 'd8h4') }), { w: 'a', b: 'b', reason: 'checkmate', winner: 'b' });
  assert.equal(roomResult({ ...room, moves: moves('e2e4', 'e7e5'), ending: { reason: 'agreed' } }).winner, null);
});

test('ratings en onderlinge uitslagen in een groep', () => {
  const members = { a: 'Anna', b: 'Bram', c: 'Cas' };
  const results = [{ w: 'a', b: 'b', winner: 'w', at: 1 }, { w: 'b', b: 'a', winner: null, at: 2 }, { w: 'a', b: 'b', winner: 'w', at: 3 }];
  const { rows, duels } = groupTable(members, results);
  assert.deepEqual(rows.map((r) => r.id), ['a', 'b', 'c']);
  assert.equal(rows[0].rating - 1000, 1000 - rows[1].rating); // wat de een wint, verliest de ander
  assert.ok(rows[0].rating > 1016);
  assert.equal(rows[2].rating, 1000);
  assert.deepEqual(duels.a.b, { win: 2, draw: 1, loss: 0 });
  assert.deepEqual(duels.b.a, { win: 0, draw: 1, loss: 2 });
  assert.deepEqual(groupTable(members, [...results].reverse()), { rows, duels }); // volgorde van binnenkomst maakt niet uit
  // Vertrekt iemand, dan houden de anderen hun rating.
  assert.equal(groupTable({ a: 'Anna' }, results).rows[0].rating, rows[0].rating);
});
