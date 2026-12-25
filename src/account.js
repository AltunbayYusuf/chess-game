// De opslag: altijd in deze browser, en als je bent ingelogd ook bij je account.
// Op claude.ai is dat je Claude-account, op de eigen website een account bij Firebase.
import { getFire, hasServer } from './firebase.js';

const OWNER_KEY = 'chess-owner'; // van wie de voortgang in deze browser is
const PROGRESS_KEYS = ['chess-games', 'chess-puzzles', 'chess-daily', 'chess-practice', 'chess-mistakes', 'chess-game', 'chess-online', 'chess-cup', 'chess-group-results'];

let account = null;
let expired = false;

// Beide soorten accounts kunnen hetzelfde: read, write, readGames en writeGame.
function claudeAccount(db, id) {
  const root = `data/users/${id}`;
  const games = () => db.collection(`${root}/lists/games`);
  return {
    async read(name) {
      const snapshot = await db.doc(`${root}/${name}`).get();
      return snapshot.exists ? snapshot.data() : {};
    },
    write: (name, data) => db.doc(`${root}/${name}`).set(data),
    async readGames(limit) {
      const { docs } = await games().orderBy('at', 'desc').limit(limit).get();
      return docs.map((doc) => ({ ...doc.data() }));
    },
    writeGame: (record) => games().doc(record.id).set(record),
  };
}

// Als tekst bewaard, want Firebase laat lege lijsten weg en staat niet elke naam toe.
function firebaseAccount(fire, id) {
  const at = (path) => fire.ref(fire.db, `users/${id}/${path}`);
  return {
    async read(name) {
      const text = (await fire.get(at(name))).val();
      return text ? JSON.parse(text) : {};
    },
    write: (name, data) => fire.set(at(name), JSON.stringify(data)),
    async readGames(limit) {
      const records = [];
      (await fire.get(fire.query(at('games'), fire.orderByChild('at'), fire.limitToLast(limit))))
        .forEach((entry) => { records.push(JSON.parse(entry.val().data)); });
      return records;
    },
    writeGame: (record) => fire.set(at(`games/${record.id}`), { at: record.at, data: JSON.stringify(record) }),
  };
}

async function connect() {
  try {
    if (globalThis.claude?.use) {
      const [db, user] = await Promise.all([globalThis.claude.use('db'), globalThis.claude.use('user')]);
      const id = await user?.id();
      return db && id ? claudeAccount(db, id) : null;
    }
    const owner = loadLocal(OWNER_KEY);
    if (!hasServer || !owner) return null;
    const fire = await getFire();
    expired = fire.login.currentUser?.uid !== owner.id;
    return expired ? null : firebaseAccount(fire, owner.id);
  } catch {
    return null;
  }
}

// Geeft null als er geen account is.
export function getAccount() {
  account ??= connect();
  return account;
}

// Wie er op de eigen website is ingelogd: { id, name }, of null.
export const getOwner = () => (hasServer && !expired ? loadLocal(OWNER_KEY) : null);

// Speelde hier iemand anders, dan gaat diens voortgang eerst weg. Voortgang zonder account verhuist mee.
export function setOwner(owner) {
  const last = loadLocal(OWNER_KEY);
  if (last && last.id !== owner.id) clearProgress();
  saveLocal(OWNER_KEY, owner);
}

export function clearProgress() {
  for (const key of [...PROGRESS_KEYS, OWNER_KEY]) localStorage.removeItem(key);
}

// Houdt bij wat er nog naar je account onderweg is, zodat uitloggen niets kwijtraakt.
const pending = new Set();
let failed = false;
export function track(work) {
  const done = work.catch(() => { failed = true; }).finally(() => pending.delete(done));
  pending.add(done);
  return done;
}
// Wacht tot alles is aangekomen. Geeft false als er iets misging.
export async function settled() {
  failed = false;
  while (pending.size) await Promise.all(pending);
  return !failed;
}

export function loadLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* opslag geblokkeerd: spelen kan gewoon door */ }
}
