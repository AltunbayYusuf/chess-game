// Vrienden via Firebase: vragen, zien wie online is en uitdagen. Alleen voor wie een gebruikersnaam heeft.
//   handles/<naam>        id           wie een naam heeft
//   players/<id>          je kaartje; alleen te lezen door wie jij als vriend hebt
//   friends/<id>/<vriend> naam         wie jij als vriend hebt
//   asks/<id>/<van>       naam         vriendschapsverzoeken aan jou
//   challenges/<id>/<van> uitdaging    een partij die op jou wacht
import { fail, usernameOf } from './login.js';
import { getFire } from './firebase.js';

const CHALLENGE_LIFE = 15 * 60_000;

// onChange krijgt { friends, asks, challenges }, telkens als er iets verandert.
// Geeft null als je nog geen gebruikersnaam hebt.
export async function openFriends(shownName, onChange) {
  const fire = await getFire();
  const { db, ref, get, set, update, remove, onValue, onDisconnect, serverTimestamp, login } = fire;
  const uid = login.currentUser?.uid;
  const handle = uid && await usernameOf(fire);
  if (!handle) return null;
  const at = (path) => ref(db, path);
  const name = shownName.toLowerCase() === handle ? shownName : handle;
  if ((await get(at(`handles/${handle}`))).val() !== uid) await set(at(`handles/${handle}`), uid);
  await update(at(`players/${uid}`), { name, online: true, at: serverTimestamp() });

  const friends = new Map(); // id -> { id, name, mutual, online, rating, puzzles, room }
  const stops = new Map(); // id -> stopt met volgen
  let asks = [];
  let challenges = [];
  const changed = () => onChange({ friends: [...friends.values()], asks, challenges });

  // Je ziet een vriend pas als die jou ook heeft toegevoegd; anders weigert de server.
  function follow(id) {
    stops.get(id)?.();
    stops.set(id, onValue(at(`players/${id}`), (snapshot) => {
      const card = snapshot.val();
      const { name: known } = friends.get(id) ?? {};
      if (!known) return;
      friends.set(id, card
        ? { id, name: String(card.name), mutual: true, online: card.online === true, rating: Number(card.rating) || 0, puzzles: Number(card.puzzles) || 0, room: card.room ?? null }
        : { id, name: known, mutual: false });
      changed();
    }, () => {
      const known = friends.get(id);
      if (known) friends.set(id, { id, name: known.name, mutual: false });
      changed();
    }));
  }

  onValue(at(`friends/${uid}`), (snapshot) => {
    const now = snapshot.val() ?? {};
    for (const id of friends.keys()) {
      if (now[id]) continue;
      stops.get(id)?.();
      stops.delete(id);
      friends.delete(id);
    }
    for (const [id, known] of Object.entries(now)) {
      if (friends.has(id)) continue;
      friends.set(id, { id, name: String(known), mutual: false });
      follow(id);
    }
    changed();
  });
  onValue(at(`asks/${uid}`), (snapshot) => {
    const all = Object.entries(snapshot.val() ?? {});
    // Vroeg je het zelf al, dan is dit het antwoord: jullie zijn nu vrienden.
    for (const [id] of all.filter(([from]) => friends.has(from))) {
      follow(id);
      remove(at(`asks/${uid}/${id}`)).catch(() => {});
    }
    asks = all.filter(([id]) => !friends.has(id)).map(([id, from]) => ({ id, name: String(from) }));
    changed();
  });
  onValue(at(`challenges/${uid}`), (snapshot) => {
    challenges = Object.entries(snapshot.val() ?? {})
      .filter(([id, c]) => friends.has(id) && Date.now() - c.at < CHALLENGE_LIFE)
      .map(([id, c]) => ({ id, code: c.code, minutes: Number(c.minutes), increment: Number(c.increment) }));
    changed();
  });

  // Laat zien dat je er bent, ook met meer dan één tabblad open.
  let connected = false;
  const appear = () => update(at(`players/${uid}`), { online: true, at: serverTimestamp() }).catch(() => {});
  onValue(at('.info/connected'), (snapshot) => {
    connected = Boolean(snapshot.val());
    if (!connected) return;
    onDisconnect(at(`players/${uid}`)).update({ online: false, room: null, at: serverTimestamp() }).then(appear).catch(() => {});
  });
  onValue(at(`players/${uid}/online`), (snapshot) => { if (snapshot.val() === false && connected) appear(); });

  return {
    name,
    async add(wanted) {
      const key = wanted.trim().toLowerCase();
      if (!/^[a-z0-9_-]{3,20}$/.test(key)) throw fail('username');
      const id = (await get(at(`handles/${key}`))).val();
      if (!id) throw fail('no-player');
      if (id === uid) throw fail('own-name');
      if (friends.get(id)?.mutual) throw fail('already-friends');
      const asked = asks.some((ask) => ask.id === id);
      await set(at(`friends/${uid}/${id}`), asks.find((ask) => ask.id === id)?.name ?? key);
      await set(at(`asks/${id}/${uid}`), name);
      if (asked) await remove(at(`asks/${uid}/${id}`));
      return asked;
    },
    // Bij het uitloggen: daarna mag je hier niets meer wijzigen.
    async hide() {
      connected = false;
      await update(at(`players/${uid}`), { online: false, room: null, at: serverTimestamp() });
    },
    refuse: (id) => remove(at(`asks/${uid}/${id}`)),
    async unfriend(id) {
      await remove(at(`asks/${id}/${uid}`));
      await remove(at(`friends/${id}/${uid}`));
      await remove(at(`friends/${uid}/${id}`));
    },
    share: (card) => update(at(`players/${uid}`), { ...card, at: serverTimestamp() }),
    // Daagt een vriend uit voor een partij die al klaarstaat. onGone: de uitdaging is weg.
    async challenge(id, { code, minutes, increment }, onGone) {
      const path = at(`challenges/${id}/${uid}`);
      await set(path, { code, minutes, increment, at: serverTimestamp() });
      onDisconnect(path).remove().catch(() => {});
      const stop = onValue(path, (snapshot) => { if (snapshot.val()?.code !== code) onGone(); });
      return () => {
        stop();
        onDisconnect(path).cancel().catch(() => {});
        remove(path).catch(() => {});
      };
    },
    answered: (id) => remove(at(`challenges/${uid}/${id}`)),
  };
}
