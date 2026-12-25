// Bewaart hoe ver je bent met de puzzels: `reached` is het hoogste level dat open is.
// Altijd in deze browser, en op claude.ai ook bij je account, zodat het op elk apparaat klopt.
const KEY = 'chess-puzzles';

export function loadReached(max) {
  try {
    const { reached } = JSON.parse(localStorage.getItem(KEY)) ?? {};
    return Number.isInteger(reached) ? Math.min(Math.max(reached, 0), max) : 0;
  } catch {
    return 0;
  }
}

let account = null; // het document bij je account, zodra dat gevonden is

export function saveReached(reached) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ reached }));
  } catch { /* opslag geblokkeerd */ }
  account?.set({ reached }).catch(() => {});
}

// Haalt de stand bij het account op. Geeft null als er geen account is, zoals lokaal.
// De voortgang loopt alleen op, dus bij verschil geldt altijd het hoogste level.
export async function loadAccountReached() {
  try {
    if (!window.claude?.use) return null;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const id = await user?.id();
    if (!db || !id) return null;
    const doc = db.doc(`data/users/${id}/puzzles`);
    const snapshot = await doc.get();
    account = doc;
    const reached = snapshot.exists ? snapshot.data().reached : 0;
    return Number.isInteger(reached) ? reached : 0;
  } catch {
    return null;
  }
}
