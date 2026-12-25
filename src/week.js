// Je weekoverzicht: wat je de laatste zeven dagen deed en waar je fouten vandaan komen.
import { resultFor } from './history.js';
import { dayName } from './progress.js';
import { ratingHistory } from './rating.js';

const DAY = 86_400_000;
const PIECES = { N: 'je paarden', B: 'je lopers', R: 'je torens', Q: 'je dame', K: 'je koning', O: 'je koning' };
const PHASES = [[20, 'in de opening'], [60, 'in het middenspel'], [Infinity, 'in het eindspel']];

// Wat het vaakst voorkomt, of null als er geen duidelijke winnaar is.
function mostCommon(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const [first, second] = [...counts].sort((a, b) => b[1] - a[1]);
  return first && first[1] > (second?.[1] ?? 0) ? first[0] : null;
}

export function weekReport({ games, days, mistakes }, now) {
  const since = now - 7 * DAY;
  const recent = games.filter((r) => r.at > since && r.at <= now && resultFor(r));
  const count = (result) => recent.filter((r) => resultFor(r) === result).length;
  const solved = Array.from({ length: 7 }, (_, i) => dayName(new Date(now - i * DAY))).filter((day) => days.includes(day)).length;
  const items = mistakes.items.filter((m) => m.at > since && m.at <= now);
  return {
    played: recent.length,
    win: count('win'),
    draw: count('draw'),
    loss: count('loss'),
    change: ratingHistory(games).filter((h) => h.at > since && h.at <= now).reduce((sum, h) => sum + h.change, 0),
    solved,
    mistakes: items.length,
    fixed: items.filter((m) => m.done).length,
    // Pas iets zeggen vanaf drie fouten, anders is het toeval.
    piece: items.length < 3 ? null : mostCommon(items.map((m) => PIECES[m.played?.[0]] ?? 'je pionnen')),
    phase: items.length < 3 ? null : mostCommon(items.map((m) => PHASES.find(([end]) => Number(m.id.split(':').at(-1)) < end)[1])),
  };
}
