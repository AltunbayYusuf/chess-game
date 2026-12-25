import test from 'node:test';
import assert from 'node:assert/strict';
import { countResults, resultFor } from '../src/history.js';
import { newCode, readRoom, roomClock, roomMoves, validCode } from '../src/room.js';

const at = (id, seconds) => ({ id, at: seconds * 1000 });

test('de klok volgt uit de tijden van de server', () => {
  const settings = { minutes: 1, increment: 2 };
  assert.deepEqual(roomClock(settings, []), { w: 60_000, b: 60_000 });
  // De eerste zet van wit kost geen tijd; daarna 10 s voor zwart en 5 s voor wit, met 2 s erbij.
  assert.deepEqual(roomClock(settings, [at('e2e4', 100), at('e7e5', 110), at('g1f3', 115)]), { w: 57_000, b: 52_000 });
  assert.deepEqual(roomClock(settings, [at('e2e4', 0), at('e7e5', 90)]).b, 2000);
});

test('zetten staan op volgorde en na een gat stopt het', () => {
  assert.deepEqual(roomMoves({ moves: { m001: at('e7e5', 2), m000: at('e2e4', 1), m003: at('a7a6', 3) } }).map((m) => m.id), ['e2e4', 'e7e5']);
  assert.deepEqual(roomMoves({}), []);
});

test('een partij lezen vanuit elke speler', () => {
  const data = { w: 'anna', b: 'bram', names: { w: 'Anna' }, variant: 'standard', minutes: 3, increment: 0, here: { b: false }, rematch: 'x' };
  const room = readRoom(data, 'anna');
  assert.deepEqual([room.you, room.full, room.names.b, room.here.b, room.here.w, room.rematch], ['w', true, 'Je vriend', false, true, null]);
  assert.equal(readRoom(data, 'cas').you, null);
});

test('codes zijn geldig en verschillend', () => {
  const codes = Array.from({ length: 200 }, () => newCode());
  assert.ok(codes.every(validCode));
  assert.equal(new Set(codes).size, 200);
  assert.equal(validCode('../rooms'), false);
});

test('online partijen tellen apart mee', () => {
  const record = { bot: null, online: true, you: 'b', winner: 'b' };
  assert.equal(resultFor(record), 'win');
  assert.deepEqual(countResults([record]).online, { win: 1, draw: 0, loss: 0 });
  assert.equal(countResults([record]).total.win, 0);
});
