// Bewaart hoe ver je bent met de puzzels en welke dagpuzzels je hebt opgelost.
// Altijd in deze browser, en op claude.ai ook bij je account, zodat het op elk apparaat klopt.
import { getAccount, loadLocal, saveLocal } from './account.js';

const LEVELS_KEY = 'chess-puzzles';
const DAILY_KEY = 'chess-daily';

async function saveAccount(name, data) {
  const account = await getAccount();
  await account?.db.doc(`${account.root}/${name}`).set(data).catch(() => {});
}

// Geeft null als er geen account is of als het niet te lezen is.
async function loadAccount(name) {
  try {
    const account = await getAccount();
    if (!account) return null;
    const snapshot = await account.db.doc(`${account.root}/${name}`).get();
    return snapshot.exists ? snapshot.data() : {};
  } catch {
    return null;
  }
}

// `reached` is het hoogste level dat open is.
export function loadReached(max) {
  const reached = loadLocal(LEVELS_KEY)?.reached;
  return Number.isInteger(reached) ? Math.min(Math.max(reached, 0), max) : 0;
}

export function saveReached(reached) {
  saveLocal(LEVELS_KEY, { reached });
  saveAccount('puzzles', { reached });
}

export async function loadAccountReached() {
  const data = await loadAccount('puzzles');
  if (!data) return null;
  return Number.isInteger(data.reached) ? data.reached : 0;
}

// Een dag als '2026-12-25', in de tijd van de speler.
export const dayName = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
  .map((n) => String(n).padStart(2, '0')).join('-');
export const dayNumber = (day) => Date.parse(`${day}T00:00:00Z`) / 86_400_000;

const validDays = (days) => (Array.isArray(days) ? days.filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)) : []);
export const mergeDays = (a, b) => [...new Set([...validDays(a), ...validDays(b)])].sort();

export const loadDays = () => mergeDays(loadLocal(DAILY_KEY)?.days, []);
export function saveDays(days) {
  saveLocal(DAILY_KEY, { days });
  saveAccount('daily', { days });
}
export async function loadAccountDays() {
  const data = await loadAccount('daily');
  return data && mergeDays(data.days, []);
}

// Hoeveel dagen op rij, tot en met vandaag. Is vandaag nog niet gedaan, dan telt de reeks tot gisteren.
export function streak(days, today) {
  const solved = new Set(days.map(dayNumber));
  let day = dayNumber(today);
  if (!solved.has(day)) day--;
  let count = 0;
  while (solved.has(day - count)) count++;
  return count;
}
