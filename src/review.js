// Beoordeelt de zetten van een partij, op basis van de waardering van elke stelling.

export const LABELS = {
  best: { text: 'de beste zet', sign: '' },
  good: { text: 'een goede zet', sign: '' },
  inaccuracy: { text: 'onnauwkeurig', sign: '?!' },
  mistake: { text: 'een fout', sign: '?' },
  blunder: { text: 'een blunder', sign: '??' },
};

// Winstkans in procenten bij een score in honderdsten van een pion. Formule van Lichess
// (https://lichess.org/page/accuracy): een pion verliezen telt zwaarder als het nog gelijk staat.
export function winChance(score) {
  const capped = Math.max(-1000, Math.min(1000, score));
  return 100 / (1 + Math.exp(-0.00368208 * capped));
}

// before en after: { score, best } van de stelling voor en na de zet, elk voor wie daar aan zet is.
export function judge(id, before, after) {
  const loss = id === before.best ? 0 : Math.max(0, winChance(before.score) - winChance(-after.score));
  let label = 'good';
  if (id === before.best) label = 'best';
  else if (loss >= 15) label = 'blunder';
  else if (loss >= 10) label = 'mistake';
  else if (loss >= 5) label = 'inaccuracy';
  return { label, loss };
}

// Gemiddelde nauwkeurigheid in procenten, of null zonder zetten.
export function accuracy(losses) {
  if (!losses.length) return null;
  const each = losses.map((loss) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669)));
  return Math.round(each.reduce((sum, value) => sum + value, 0) / each.length);
}
