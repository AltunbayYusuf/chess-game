// Andere spelvormen: Chess960 en drie keer schaak.
import { START_FEN } from './engine.js';

export const VARIANTS = {
  standard: { name: 'Gewoon' },
  chess960: { name: 'Chess960', rule: 'De stukken op de achterste rij beginnen in een andere volgorde. Rokeren doe je door je koning op je eigen toren te zetten.' },
  threeCheck: { name: 'Drie keer schaak', rule: 'Wie voor de derde keer schaak geeft, wint. Schaakmat wint natuurlijk ook.' },
};

// Lopers op verschillende kleuren en de koning tussen de torens, verder is alles loting.
export function chess960Fen(random = Math.random) {
  const row = Array(8).fill(null);
  const pick = (list) => list[Math.floor(random() * list.length)];
  const free = () => row.flatMap((piece, i) => (piece ? [] : [i]));
  row[pick([0, 2, 4, 6])] = 'b';
  row[pick([1, 3, 5, 7])] = 'b';
  for (const piece of 'qnn') row[pick(free())] = piece;
  free().forEach((i, n) => { row[i] = 'rkr'[n]; });
  const back = row.join('');
  return `${back}/pppppppp/8/8/8/8/PPPPPPPP/${back.toUpperCase()} w KQkq - 0 1`;
}

export function startFen(variant, random) {
  if (variant === 'chess960') return chess960Fen(random);
  return variant === 'threeCheck' ? `${START_FEN} +0+0` : START_FEN;
}
