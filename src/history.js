// Bewaart gespeelde partijen en telt de resultaten op.
import { getAccount, loadLocal, saveLocal } from './account.js';

const KEY = 'chess-games';
const LIMIT = 500; // de oudste partijen vallen eraf

const valid = (r) => Boolean(r) && typeof r.id === 'string' && typeof r.moves === 'string' && Number.isFinite(r.at);

// Nieuwste eerst. Staat een partij er twee keer in, dan geldt de laatst gespeelde versie.
export function mergeGames(a, b) {
  const byId = new Map();
  for (const record of [...a, ...b].filter(valid)) {
    if (!(byId.get(record.id)?.at >= record.at)) byId.set(record.id, record);
  }
  return [...byId.values()].sort((x, y) => y.at - x.at).slice(0, LIMIT);
}

export function loadGames() {
  const stored = loadLocal(KEY);
  return mergeGames(Array.isArray(stored) ? stored : [], []);
}

const collection = (account) => account.db.collection(`${account.root}/lists/games`);

// Meerdere tegelijk, bij het inlezen van PGN.
export const saveGames = (games, records) => records.reduce(saveGame, games);

export function saveGame(games, record) {
  const merged = mergeGames([record], games);
  saveLocal(KEY, merged);
  getAccount().then((account) => account && collection(account).doc(record.id).set(record)).catch(() => {});
  return merged;
}

// Voegt de partijen van je andere apparaten toe en bewaart daar wat er nog ontbreekt.
export async function syncGames(current) {
  try {
    const account = await getAccount();
    if (!account) return null;
    const { docs } = await collection(account).orderBy('at', 'desc').limit(LIMIT).get();
    const stored = docs.map((doc) => ({ ...doc.data() })).filter(valid);
    const merged = mergeGames(current(), stored);
    saveLocal(KEY, merged);
    const known = new Map(stored.map((r) => [r.id, r.at]));
    const missing = merged.filter((r) => !(known.get(r.id) >= r.at));
    (async () => {
      for (const record of missing) await collection(account).doc(record.id).set(record);
    })().catch(() => {});
    return merged;
  } catch {
    return null;
  }
}

// Resultaat voor jou: 'win', 'loss' of 'draw'. Zonder bot is er geen 'jij', dan null.
export function resultFor({ bot, online, you, winner }) {
  if (!bot && !online) return null;
  if (!winner) return 'draw';
  if (online) return winner === you ? 'win' : 'loss';
  return winner === bot.color ? 'loss' : 'win';
}

// Per niveau en in totaal: gewonnen, remise en verloren.
export function countResults(games) {
  const empty = () => ({ win: 0, draw: 0, loss: 0 });
  const stats = { total: empty(), levels: {}, online: empty(), friends: 0 };
  for (const record of games) {
    const result = resultFor(record);
    if (!result) { stats.friends++; continue; }
    if (record.online) { stats.online[result]++; continue; }
    stats.total[result]++;
    (stats.levels[record.bot.level] ??= empty())[result]++;
  }
  return stats;
}
