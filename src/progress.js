// Bewaart hoe ver je bent met de puzzels en welke dagpuzzels je hebt opgelost.
// Altijd in deze browser, en als je bent ingelogd ook bij je account, zodat het op elk apparaat klopt.
import { getAccount, loadLocal, saveLocal, track } from './account.js';
import { mergeMistakes } from './mistakes.js';

const LEVELS_KEY = 'chess-puzzles';
const DAILY_KEY = 'chess-daily';

const saveAccount = (name, data) => track(getAccount().then((account) => account?.write(name, data)));

// Geeft null als er geen account is of als het niet te lezen is.
async function loadAccount(name) {
  try {
    const account = await getAccount();
    return account ? await account.read(name) : null;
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

export function longestStreak(days) {
  let best = 0;
  let run = 0;
  let last = null;
  for (const day of mergeDays(days, []).map(dayNumber)) {
    run = day - 1 === last ? run + 1 : 1;
    last = day;
    best = Math.max(best, run);
  }
  return best;
}

// Geleerde openingen, gehaalde lessen en eindspelen en je record in de puzzelrace.
const PRACTICE_KEY = 'chess-practice';
const names = (list) => (Array.isArray(list) ? list.filter((name) => typeof name === 'string') : []);
export const mergePractice = (a, b) => ({
  openings: [...new Set([...names(a?.openings), ...names(b?.openings)])],
  endgames: [...new Set([...names(a?.endgames), ...names(b?.endgames)])],
  lessons: [...new Set([...names(a?.lessons), ...names(b?.lessons)])],
  race: Math.max(Number(a?.race) || 0, Number(b?.race) || 0),
});
const MISTAKES_KEY = 'chess-mistakes';

// Bewaart en vergelijkt een lijst die alleen kan groeien: `merge` voegt twee versies samen.
function store(key, name, merge) {
  return {
    load: () => merge(loadLocal(key), null),
    save(data) {
      saveLocal(key, data);
      saveAccount(name, data);
    },
    // Geeft de samengevoegde stand, of null als er geen account is.
    async sync(current) {
      const stored = await loadAccount(name);
      if (!stored) return null;
      const merged = merge(stored, current());
      saveLocal(key, merged);
      if (JSON.stringify(merged) !== JSON.stringify(merge(stored, null))) saveAccount(name, merged);
      return merged;
    },
  };
}
export const practiceStore = store(PRACTICE_KEY, 'practice', mergePractice);
export const mistakesStore = store(MISTAKES_KEY, 'mistakes', mergeMistakes);
