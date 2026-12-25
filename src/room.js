// Leest de gegevens van een online partij. Kent Firebase niet, zodat het los te testen is.
import { START_FEN } from './engine.js';

export const plyKey = (ply) => `m${String(ply).padStart(3, '0')}`;
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789'; // zonder tekens die op elkaar lijken

export function newCode(random = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n) {
  return Array.from({ length: 10 }, () => LETTERS[random(LETTERS.length)]).join('');
}
// Vaste berichtjes: zo kan niemand iets vervelends typen. De volgorde ligt vast.
export const PHRASES = ['Hallo!', 'Veel succes!', 'Goed gespeeld!', 'Mooie zet!', 'Oeps!', 'Dank je!', 'Nog een keer?', 'Ik moet gaan, tot later!'];
export const validCode = (code) => /^[a-z0-9]{10}$/.test(code ?? '');

// De zetten op volgorde. Ontbreekt er een, dan telt alles daarna nog niet mee.
export function roomMoves(data) {
  const moves = [];
  for (let move; (move = data.moves?.[plyKey(moves.length)]);) moves.push(move);
  return moves;
}

// Hoeveel tijd ieder over heeft na de laatste zet, volgens de tijden van de server.
// De klok loopt pas na de eerste zet van wit.
export function roomClock({ minutes, increment }, moves) {
  const left = { w: minutes * 60_000, b: minutes * 60_000 };
  moves.forEach(({ at }, ply) => {
    if (!ply) return;
    const side = ply % 2 ? 'b' : 'w';
    left[side] = Math.max(0, left[side] - (at - moves[ply - 1].at)) + increment * 1000;
  });
  return left;
}

export function readRoom(data, uid) {
  const you = data.w === uid ? 'w' : data.b === uid ? 'b' : null;
  const name = (side) => String(data.names?.[side] ?? (side === you ? 'Jij' : 'Je vriend')).slice(0, 20);
  const say = (side) => (PHRASES[data.say?.[side]?.text] ? { text: PHRASES[data.say[side].text], at: data.say[side].at } : null);
  return {
    you,
    ids: { w: data.w ?? null, b: data.b ?? null },
    full: Boolean(data.w && data.b),
    fen: data.fen ?? START_FEN,
    variant: data.variant,
    minutes: data.minutes,
    increment: data.increment,
    names: { w: name('w'), b: name('b') },
    here: { w: data.here?.w !== false, b: data.here?.b !== false },
    say: { w: say('w'), b: say('b') },
    moves: roomMoves(data),
    draw: data.draw ?? null,
    ending: data.ending ? { reason: data.ending.reason, color: data.ending.color ?? null } : null,
    rematch: validCode(data.rematch) ? data.rematch : null,
  };
}
