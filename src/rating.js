// Je rating in dit spel, berekend uit je partijen tegen de bot met de Elo-formule.
// De ratings van de bots zijn een schatting en niet te vergelijken met chess.com of Lichess.
import { resultFor } from './history.js';

export const BOT_RATINGS = { 1: 400, 2: 550, 3: 700, 4: 900, 5: 1100, 6: 1250, 7: 1400, 8: 1550, 9: 1600, 10: 1700 };
const START = 800;
const POINTS = { win: 1, draw: 0.5, loss: 0 };

// Alleen gewone partijen waarin je geen zetten terugnam tellen mee.
const counts = (record) => Boolean(resultFor(record)) && !record.undone && (record.variant ?? 'standard') === 'standard';

// Oudste eerst: { at, rating, change, result, level }.
export function ratingHistory(games) {
  let rating = START;
  return games.filter(counts).sort((a, b) => a.at - b.at).map((record, i) => {
    const result = resultFor(record);
    const expected = 1 / (1 + 10 ** (((BOT_RATINGS[record.bot.level] ?? START) - rating) / 400));
    // De eerste tien partijen wegen zwaarder, zodat je snel op je eigen niveau komt.
    const change = Math.round((i < 10 ? 40 : 20) * (POINTS[result] - expected));
    rating += change;
    return { id: record.id, at: record.at, rating, change, result, level: record.bot.level };
  });
}
