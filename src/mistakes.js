// Oefenen op je eigen fouten: elke blunder uit je partijen wordt een puzzel.
import { toFen } from './engine.js';

const LIMIT = 200;
export const recordKey = (record) => `${record.id} ${record.at}`;

// Jouw kleur in een partij, of null als dat niet bekend is.
export const yourSide = (record) => (record.bot ? (record.bot.color === 'w' ? 'b' : 'w') : record.you ?? null);

// scores en verdicts komen uit het nakijken. Elke puzzel begint met de zet van de tegenstander.
export function mistakesFrom(record, game, scores, verdicts) {
  const you = yourSide(record);
  return verdicts.flatMap(({ label }, i) => {
    const { turn } = game.positions[i];
    const { score, best } = scores[i];
    // In een verloren stelling valt er niets meer te leren.
    if (turn !== you || !['mistake', 'blunder'].includes(label) || !best || score < -600) return [];
    const first = Math.max(0, i - 1);
    return [{
      id: `${record.id}:${i}`, at: record.at, side: turn, score, done: false,
      fen: toFen(game.positions[first]), played: game.moves[i].san,
      line: [...game.moves.slice(first, i).map((m) => m.id), best].join(' '),
    }];
  });
}

const valid = (m) => Boolean(m) && typeof m.id === 'string' && typeof m.fen === 'string' && typeof m.line === 'string';

export function mergeMistakes(a, b) {
  const items = new Map();
  for (const item of [...(a?.items ?? []), ...(b?.items ?? [])].filter(valid)) {
    items.set(item.id, { ...item, done: Boolean(item.done || items.get(item.id)?.done) });
  }
  return {
    scanned: [...new Set([...(a?.scanned ?? []), ...(b?.scanned ?? [])])].slice(-600),
    items: [...items.values()].sort((x, y) => y.at - x.at).slice(0, LIMIT),
  };
}
