// Groepen van vrienden via Firebase.
//   groups/<code>        { name, owner, created, members: { id: naam }, games: { partij: tijd } }
//   groupsOf/<id>/<code> true        in welke groepen je zit
//   invites/<id>/<code>  groepsnaam  uitnodigingen van vrienden
// Een groep onthoudt alleen welke partijen er waren; de uitslag komt uit de partij zelf.
import { loadLocal, saveLocal } from './account.js';
import { getFire } from './firebase.js';
import { roomResult } from './group.js';
import { newCode } from './room.js';

const CACHE_KEY = 'chess-group-results'; // afgelopen partijen veranderen niet meer

const BUSY_LIFE = 3 * 3_600_000; // daarna is een partij waarschijnlijk verlaten

// onChange krijgt { groups: [{ code, name, owner, members, games }], invites: [{ code, name }] }.
export async function openGroups(name, onChange) {
  const { db, ref, get, set, remove, onValue, serverTimestamp, login } = await getFire();
  const { uid } = login.currentUser;
  const at = (path) => ref(db, path);
  const groups = new Map();
  const stops = new Map();
  let invites = [];
  const changed = () => onChange({
    groups: [...groups].filter(([, group]) => group?.members?.[uid]).map(([code, group]) => ({ code, games: {}, ...group })),
    invites: invites.filter(({ code }) => !groups.get(code)?.members?.[uid]),
  });
  const drop = (code) => {
    stops.get(code)?.();
    stops.delete(code);
    groups.delete(code);
  };

  onValue(at(`groupsOf/${uid}`), (snapshot) => {
    const now = Object.keys(snapshot.val() ?? {});
    for (const code of [...stops.keys()]) if (!now.includes(code)) drop(code);
    for (const code of now) {
      if (stops.has(code)) continue;
      stops.set(code, onValue(at(`groups/${code}`), (group) => {
        groups.set(code, group.val());
        changed();
      }));
    }
    changed();
  }, () => {});
  onValue(at(`invites/${uid}`), (snapshot) => {
    invites = Object.entries(snapshot.val() ?? {}).map(([code, title]) => ({ code, name: String(title) }));
    changed();
  }, () => {});

  const results = new Map(Object.entries(loadLocal(CACHE_KEY) ?? {}));
  const busy = new Map(); // partijen zonder uitslag: { w, b }
  const following = new Map();
  // Volgt een partij tot hij klaar is, zodat de stand dan vanzelf klopt.
  function follow(room) {
    if (results.has(room)) return undefined;
    if (!following.has(room)) {
      following.set(room, new Promise((resolve, reject) => {
        const stop = onValue(at(`rooms/${room}`), (snapshot) => {
          const data = snapshot.val();
          const result = roomResult(data);
          const fresh = busy.has(room);
          if (result) {
            results.set(room, result);
            saveLocal(CACHE_KEY, Object.fromEntries(results));
            busy.delete(room);
            setTimeout(() => stop());
            if (fresh) changed();
          } else if (data && !data.ending) busy.set(room, { w: data.w, b: data.b });
          else busy.delete(room);
          resolve();
        }, reject);
      }));
      following.get(room).catch(() => following.delete(room));
    }
    return following.get(room);
  }
  return {
    uid,
    async create(title) {
      const code = newCode();
      await set(at(`groups/${code}`), { name: title, owner: uid, created: serverTimestamp(), members: { [uid]: name } });
      await set(at(`groupsOf/${uid}/${code}`), true);
      return code;
    },
    // Hoe de groep heet waarvoor je een link kreeg, of null als hij niet bestaat.
    peek: async (code) => (await get(at(`groups/${code}/name`))).val(),
    async join(code) {
      await set(at(`groups/${code}/members/${uid}`), name);
      await set(at(`groupsOf/${uid}/${code}`), true);
      await remove(at(`invites/${uid}/${code}`));
    },
    refuse: (code) => remove(at(`invites/${uid}/${code}`)),
    invite: (code, id) => set(at(`invites/${id}/${code}`), groups.get(code).name),
    async quit(code) {
      await remove(at(`groups/${code}/members/${uid}`));
      await remove(at(`groupsOf/${uid}/${code}`));
    },
    expel: (code, id) => remove(at(`groups/${code}/members/${id}`)),
    // Een online partij telt in elke groep waar jullie allebei in zitten.
    record(room, rival) {
      for (const [code, group] of groups) {
        if (!group?.members?.[uid] || !group.members[rival] || group.games?.[room]) continue;
        set(at(`groups/${code}/games/${room}`), serverTimestamp()).catch(() => {}); // je tegenstander was net eerder
      }
    },
    // Alle partijen die klaar zijn, oudste eerst, en de partijen die nu bezig zijn.
    async results(games) {
      await Promise.all(Object.keys(games).map(follow));
      const known = (list) => Object.entries(games).filter(([room]) => list.has(room))
        .map(([room, time]) => ({ ...list.get(room), room, at: Number(time) })).sort((a, b) => a.at - b.at);
      return { results: known(results), playing: known(busy).filter(({ at: time }) => Date.now() - time < BUSY_LIFE) };
    },
    game: async (room) => (await get(at(`rooms/${room}`))).val(),
  };
}
